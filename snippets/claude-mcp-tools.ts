/**
 * Read-only Anthropic Claude MCP server tools for the InstaBids OpenAPI 3.1.0 catalog.
 * Zero API keys, zero cookies, strictly read-only GET endpoints on https://instabids.ai.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const BASE_URL = "https://instabids.ai";

async function fetchJson(path: string): Promise<unknown> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { Accept: "application/json", "User-Agent": "instabids-ohqs-openapi-catalog/1.0.0" },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${path}`);
  }
  return res.json();
}

const server = new McpServer({
  name: "instabids-open-home-catalog",
  version: "1.0.0",
});

server.tool(
  "get_calculator_index",
  "Read the public JSON index of live residential sizing calculators on instabids.ai (physical quantities only; no dollar prices).",
  {},
  async () => {
    const data = await fetchJson("/us/calculators/index.json");
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  }
);

server.tool(
  "get_shadcn_registry",
  "Read the public shadcn/ui component registry manifest at /us/r/registry.json.",
  {},
  async () => {
    const data = await fetchJson("/us/r/registry.json");
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  }
);

server.tool(
  "get_shadcn_registry_item",
  "Read a single shadcn/ui calculator registry item definition by slug from /us/r/{item}.json.",
  { item: z.string().regex(/^[a-z0-9-]+$/) },
  async ({ item }) => {
    const data = await fetchJson(`/us/r/${encodeURIComponent(item)}.json`);
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  }
);

server.tool(
  "get_ohqs_scope_data",
  "Read the public OHQS v1 bilingual scope checklist and municipal permit coverage JSON dataset.",
  {},
  async () => {
    const data = await fetchJson("/us/scope-checklists/contractor-bid-sheet-builder/data.json");
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
