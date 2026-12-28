"""Read-only OpenAI Agents SDK tools for the InstaBids OpenAPI 3.1.0 catalog.

Zero API keys, zero cookies, strictly read-only GET endpoints on https://instabids.ai.
Physical geometry, sizing, structured OHQS v1 scope, and dated public records only — never invented prices.
"""

from __future__ import annotations

import json
import urllib.parse
import urllib.request
from typing import Any

from agents import function_tool

BASE_URL = "https://instabids.ai"
USER_AGENT = "instabids-ohqs-openapi-catalog/1.0.0"


def _get_json(path: str, params: dict[str, str] | None = None) -> dict[str, Any]:
    url = f"{BASE_URL}{path}"
    if params:
        url = f"{url}?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


@function_tool
def fetch_instabids_calculator_index() -> dict[str, Any]:
    """Fetch the public JSON index of live residential sizing calculators on instabids.ai."""
    return _get_json("/us/calculators/index.json")


@function_tool
def fetch_instabids_shadcn_registry() -> dict[str, Any]:
    """Fetch the public shadcn/ui registry manifest (/us/r/registry.json) for installable calculator embeds."""
    return _get_json("/us/r/registry.json")


@function_tool
def fetch_instabids_ohqs_scope_data() -> dict[str, Any]:
    """Fetch the public OHQS v1 bilingual scope checklist and municipal permit coverage dataset."""
    return _get_json("/us/scope-checklists/contractor-bid-sheet-builder/data.json")


@function_tool
def fetch_instabids_oembed(target_url: str) -> dict[str, Any]:
    """Fetch oEmbed JSON metadata for a public instabids.ai calculator or tool page."""
    return _get_json("/us/oembed", {"url": target_url, "format": "json"})
