"""Read-only CrewAI tools for the InstaBids OpenAPI 3.1.0 catalog.

Zero API keys, zero cookies, strictly read-only GET endpoints on https://instabids.ai.
"""

from __future__ import annotations

import json
import urllib.request
from typing import Type

from crewai.tools import BaseTool
from pydantic import BaseModel, Field

BASE_URL = "https://instabids.ai"


class RegistryItemInput(BaseModel):
    item: str = Field(
        default="concrete-calculator",
        description="Slug of a public shadcn/ui item listed in https://instabids.ai/us/r/registry.json.",
    )


class InstabidsShadcnRegistryItemTool(BaseTool):
    name: str = "instabids_shadcn_registry_item"
    description: str = (
        "Reads a single public shadcn/ui calculator component definition from "
        "https://instabids.ai/us/r/{item}.json with zero API keys."
    )
    args_schema: Type[BaseModel] = RegistryItemInput

    def _run(self, item: str = "concrete-calculator") -> str:
        safe = "".join(ch for ch in item if ch.isalnum() or ch == "-")
        req = urllib.request.Request(
            f"{BASE_URL}/us/r/{safe}.json",
            headers={"Accept": "application/json", "User-Agent": "instabids-ohqs-openapi-catalog/1.0.0"},
        )
        with urllib.request.urlopen(req, timeout=15) as response:
            payload = json.loads(response.read().decode("utf-8"))
        return json.dumps(payload, indent=2)


class InstabidsOhqsScopeDataTool(BaseTool):
    name: str = "instabids_ohqs_scope_data"
    description: str = (
        "Reads the public Open Home Quote Standard (OHQS) v1 scope checklist and municipal "
        "permit coverage JSON from https://instabids.ai/us/scope-checklists/contractor-bid-sheet-builder/data.json."
    )

    def _run(self) -> str:
        req = urllib.request.Request(
            f"{BASE_URL}/us/scope-checklists/contractor-bid-sheet-builder/data.json",
            headers={"Accept": "application/json", "User-Agent": "instabids-ohqs-openapi-catalog/1.0.0"},
        )
        with urllib.request.urlopen(req, timeout=15) as response:
            payload = json.loads(response.read().decode("utf-8"))
        return json.dumps(payload, indent=2)
