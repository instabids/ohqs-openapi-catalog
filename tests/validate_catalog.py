#!/usr/bin/env python3
"""Validate OpenAPI 3.1.0 spec, YAML/JSON parity, agent snippets, and static site hygiene."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

FORBIDDEN_METHODS = {"post", "put", "patch", "delete", "options", "trace"}
BANNED_COPY_RE = re.compile(
    r"\b(backed by|licensed|vetted|verified|approved|screened|guaranteed)\b",
    re.IGNORECASE,
)
DOLLAR_PRICE_RE = re.compile(r"\$\d")
UNPREFIXED_REGISTRY_RE = re.compile(r"instabids\.ai/r/")


def load_yaml_if_available(path: Path) -> dict | None:
    try:
        import yaml  # type: ignore
    except ImportError:
        return None
    return yaml.safe_load(path.read_text(encoding="utf-8"))


def main() -> None:
    spec_json_path = ROOT / "spec" / "openapi.json"
    spec_yaml_path = ROOT / "spec" / "openapi.yaml"
    site_json_path = ROOT / "site" / "openapi.json"
    site_yaml_path = ROOT / "site" / "openapi.yaml"
    site_html_path = ROOT / "site" / "index.html"
    site_data_path = ROOT / "site" / "catalog-data.js"

    spec = json.loads(spec_json_path.read_text(encoding="utf-8"))
    site_spec = json.loads(site_json_path.read_text(encoding="utf-8"))
    assert spec == site_spec, "spec/openapi.json and site/openapi.json differ"
    assert spec_yaml_path.read_text(encoding="utf-8") == site_yaml_path.read_text(encoding="utf-8"), (
        "spec/openapi.yaml and site/openapi.yaml differ"
    )

    yaml_parsed = load_yaml_if_available(spec_yaml_path)
    if yaml_parsed is not None:
        assert yaml_parsed == spec, "spec/openapi.yaml does not match spec/openapi.json semantically"

    assert spec.get("openapi") == "3.1.0", f"Expected openapi 3.1.0, got {spec.get('openapi')}"
    assert spec.get("servers") == [
        {
            "url": "https://instabids.ai",
            "description": spec["servers"][0]["description"],
        }
    ], "Server must be https://instabids.ai"
    assert "security" not in spec, "Catalog must remain unauthenticated read-only"

    paths = spec.get("paths", {})
    assert len(paths) == 10, f"Expected 10 public GET paths, got {len(paths)}"
    expected_paths = {
        "/llms.txt",
        "/us/feed.xml",
        "/us/calculators/index.json",
        "/us/calculators/data.json",
        "/us/r/registry.json",
        "/us/r/{item}.json",
        "/us/scope-checklists/coverage",
        "/us/scope-checklists/contractor-bid-sheet-builder/data.json",
        "/us/research/state-of-us-home-projects-2027/data.json",
        "/us/oembed",
    }
    assert set(paths.keys()) == expected_paths, f"Unexpected path set: {set(paths.keys())}"

    op_ids: set[str] = set()
    for p, methods in paths.items():
        assert not p.startswith("/r/"), f"Unprefixed /r/ path forbidden: {p}"
        lower_keys = {k.lower() for k in methods.keys()}
        assert not (lower_keys & FORBIDDEN_METHODS), f"Non-GET method found on {p}: {lower_keys}"
        assert "get" in methods, f"Missing GET operation on {p}"
        op = methods["get"]
        op_id = op.get("operationId")
        assert op_id and op_id not in op_ids, f"Duplicate/missing operationId on {p}"
        op_ids.add(op_id)
        assert "200" in op.get("responses", {}), f"Missing 200 response on {p}"
        assert "security" not in op, f"Operation {op_id} must not declare security"

    item_enum = paths["/us/r/{item}.json"]["get"]["parameters"][0]["schema"]["enum"]
    assert len(item_enum) == 11 and "concrete-calculator" in item_enum and "home-calculator" in item_enum

    # Validate OpenAPI 3.1.0 strictly when openapi-spec-validator is installed (rented Linux & CI)
    try:
        from openapi_spec_validator import validate  # type: ignore

        validate(spec)
        if yaml_parsed is not None:
            validate(yaml_parsed)
        print("OPENAPI_3_1_VALIDATOR: PASS (JSON + YAML)")
    except ImportError:
        print("OPENAPI_3_1_VALIDATOR: SKIPPED_NOT_INSTALLED")

    # Validate ai-plugin.json
    plugin = json.loads((ROOT / "snippets" / "ai-plugin.json").read_text(encoding="utf-8"))
    assert plugin["auth"]["type"] == "none"
    assert plugin["api"]["type"] == "openapi"
    assert plugin["api"]["url"] == "https://instabids.github.io/ohqs-openapi-catalog/openapi.json"

    # Validate static site hygiene (DOM-safe, zero storage/fetch, rel="nofollow noopener noreferrer")
    html = site_html_path.read_text(encoding="utf-8")
    for forbidden in ("innerHTML", "outerHTML", "localStorage", "sessionStorage", "document.cookie", "fetch("):
        assert forbidden not in html, f"Forbidden token {forbidden!r} in site/index.html"

    for match in re.finditer(r'<a\b[^>]*href="https://instabids\.ai[^"]*"[^>]*>', html):
        tag = match.group(0)
        assert 'rel="nofollow noopener noreferrer"' in tag, f"Missing rel on instabids.ai link: {tag}"

    # Verify catalog-data.js embeds valid JSON matching spec/openapi.json
    data_js = site_data_path.read_text(encoding="utf-8")
    marker = "window.OHQS_OPENAPI_CATALOG = "
    idx = data_js.index(marker)
    raw_json = data_js[idx + len(marker):].strip().rstrip(";")
    bundled = json.loads(raw_json)
    assert bundled["spec"] == spec, "site/catalog-data.js spec out of sync"
    assert len(bundled["snippets"]) == 5, f"Expected 5 snippets, got {len(bundled['snippets'])}"

    # Scan all text files for compliance boundaries
    scan_paths = [
        ROOT / "README.md",
        ROOT / "CITATION.cff",
        ROOT / "context7.json",
        spec_json_path,
        spec_yaml_path,
        site_html_path,
        site_data_path,
        *sorted((ROOT / "snippets").glob("*")),
    ]
    for fp in scan_paths:
        text = fp.read_text(encoding="utf-8")
        assert not DOLLAR_PRICE_RE.search(text), f"Dollar price found in {fp}"
        assert not UNPREFIXED_REGISTRY_RE.search(text), f"Unprefixed /r/ URL found in {fp}"
        m = BANNED_COPY_RE.search(text)
        assert not m, f"Disallowed wording {m.group(0)!r} found in {fp}"

    print(f"PASS: ohqs-openapi-catalog validated ({len(paths)} GET endpoints, 5 snippets, zero innerHTML/fetch/storage)")


if __name__ == "__main__":
    main()
