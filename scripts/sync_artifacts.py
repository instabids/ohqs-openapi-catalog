#!/usr/bin/env python3
"""Synchronize OpenAPI 3.1.0 YAML, site copies, and inline catalog-data.js from spec/openapi.json + snippets/."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
SPEC_JSON = ROOT / "spec" / "openapi.json"
SPEC_YAML = ROOT / "spec" / "openapi.yaml"
SITE_DIR = ROOT / "site"
SNIPPETS_DIR = ROOT / "snippets"


def _yaml_scalar(value: Any) -> str:
    if value is None:
        return "null"
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, (int, float)):
        return str(value)
    return json.dumps(str(value), ensure_ascii=False)


def dump_yaml(data: Any, indent: int = 0) -> str:
    prefix = " " * indent
    if isinstance(data, dict):
        if not data:
            return "{}"
        lines: list[str] = []
        for k, v in data.items():
            key_str = str(k)
            if not key_str.replace("_", "").replace("-", "").isalnum() or key_str in {"true", "false", "null", "yes", "no", "on", "off"} or key_str[0].isdigit():
                key_str = json.dumps(key_str, ensure_ascii=False)
            if isinstance(v, (dict, list)) and v:
                lines.append(f"{prefix}{key_str}:")
                lines.append(dump_yaml(v, indent + 2))
            else:
                lines.append(f"{prefix}{key_str}: {_yaml_scalar(v)}")
        return "\n".join(lines)
    if isinstance(data, list):
        if not data:
            return "[]"
        lines = []
        for item in data:
            if isinstance(item, dict) and item:
                first = True
                for k, v in item.items():
                    key_str = str(k)
                    if not key_str.replace("_", "").replace("-", "").isalnum() or key_str in {"true", "false", "null", "yes", "no", "on", "off"} or key_str[0].isdigit():
                        key_str = json.dumps(key_str, ensure_ascii=False)
                    lead = f"{prefix}- " if first else f"{prefix}  "
                    first = False
                    if isinstance(v, (dict, list)) and v:
                        lines.append(f"{lead}{key_str}:")
                        lines.append(dump_yaml(v, indent + 4))
                    else:
                        lines.append(f"{lead}{key_str}: {_yaml_scalar(v)}")
            elif isinstance(item, list) and item:
                lines.append(f"{prefix}-")
                lines.append(dump_yaml(item, indent + 2))
            else:
                lines.append(f"{prefix}- {_yaml_scalar(item)}")
        return "\n".join(lines)
    return f"{prefix}{_yaml_scalar(data)}"


def main() -> None:
    spec = json.loads(SPEC_JSON.read_text(encoding="utf-8"))
    yaml_text = dump_yaml(spec) + "\n"
    SPEC_YAML.write_text(yaml_text, encoding="utf-8")

    SITE_DIR.mkdir(parents=True, exist_ok=True)
    (SITE_DIR / "openapi.json").write_text(json.dumps(spec, indent=2) + "\n", encoding="utf-8")
    (SITE_DIR / "openapi.yaml").write_text(yaml_text, encoding="utf-8")

    snippets = [
        {
            "id": "ai-plugin",
            "label": "AI Plugin Manifest (ai-plugin.json)",
            "language": "json",
            "file": "snippets/ai-plugin.json",
            "code": (SNIPPETS_DIR / "ai-plugin.json").read_text(encoding="utf-8").strip(),
        },
        {
            "id": "openai-agents",
            "label": "OpenAI Agents SDK (Python)",
            "language": "python",
            "file": "snippets/openai-agents.py",
            "code": (SNIPPETS_DIR / "openai-agents.py").read_text(encoding="utf-8").strip(),
        },
        {
            "id": "claude-mcp",
            "label": "Anthropic Claude MCP (TypeScript)",
            "language": "typescript",
            "file": "snippets/claude-mcp-tools.ts",
            "code": (SNIPPETS_DIR / "claude-mcp-tools.ts").read_text(encoding="utf-8").strip(),
        },
        {
            "id": "langchain",
            "label": "LangChain Tools (Python)",
            "language": "python",
            "file": "snippets/langchain-tools.py",
            "code": (SNIPPETS_DIR / "langchain-tools.py").read_text(encoding="utf-8").strip(),
        },
        {
            "id": "crewai",
            "label": "CrewAI Tools (Python)",
            "language": "python",
            "file": "snippets/crewai-tools.py",
            "code": (SNIPPETS_DIR / "crewai-tools.py").read_text(encoding="utf-8").strip(),
        },
    ]

    bundle = {"spec": spec, "snippets": snippets}
    js_payload = (
        "// Auto-generated from spec/openapi.json and snippets/* by scripts/sync_artifacts.py.\n"
        "window.OHQS_OPENAPI_CATALOG = "
        + json.dumps(bundle, ensure_ascii=False, indent=2)
        + ";\n"
    )
    (SITE_DIR / "catalog-data.js").write_text(js_payload, encoding="utf-8")
    print(f"SYNCED: {len(spec['paths'])} paths, {len(snippets)} agent snippets")


if __name__ == "__main__":
    main()
