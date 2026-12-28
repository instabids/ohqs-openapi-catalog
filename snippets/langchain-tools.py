"""Read-only LangChain tools for the InstaBids OpenAPI 3.1.0 catalog.

Zero API keys, zero cookies, strictly read-only GET endpoints on https://instabids.ai.
"""

from __future__ import annotations

import json
import urllib.request
from typing import Any

from langchain_core.tools import tool

BASE_URL = "https://instabids.ai"


def _fetch_json(path: str) -> dict[str, Any]:
    req = urllib.request.Request(
        f"{BASE_URL}{path}",
        headers={"Accept": "application/json", "User-Agent": "instabids-ohqs-openapi-catalog/1.0.0"},
    )
    with urllib.request.urlopen(req, timeout=15) as response:
        return json.loads(response.read().decode("utf-8"))


@tool
def instabids_calculator_index() -> dict[str, Any]:
    """Retrieve the public JSON index of residential sizing calculators on instabids.ai."""
    return _fetch_json("/us/calculators/index.json")


@tool
def instabids_shadcn_registry() -> dict[str, Any]:
    """Retrieve the public shadcn/ui registry manifest (/us/r/registry.json)."""
    return _fetch_json("/us/r/registry.json")


@tool
def instabids_ohqs_scope_data() -> dict[str, Any]:
    """Retrieve the public OHQS v1 scope checklist and municipal permit coverage JSON."""
    return _fetch_json("/us/scope-checklists/contractor-bid-sheet-builder/data.json")


@tool
def instabids_research_dataset() -> dict[str, Any]:
    """Retrieve the 2027 U.S. Home Projects public-record research JSON dataset."""
    return _fetch_json("/us/research/state-of-us-home-projects-2027/data.json")
