// Auto-generated from spec/openapi.json and snippets/* by scripts/sync_artifacts.py.
window.OHQS_OPENAPI_CATALOG = {
  "spec": {
    "openapi": "3.1.0",
    "jsonSchemaDialect": "https://json-schema.org/draft/2020-12/schema",
    "info": {
      "title": "InstaBids Open Home Public Read-Only Catalog API",
      "summary": "Read-only public HTTP GET endpoints for residential sizing calculators, shadcn/ui calculator registry items, OHQS v1 scope checklists, public-record research datasets, Atom syndication, and oEmbed metadata.",
      "description": "InstaBids is an AI-run marketplace for homeowners and property managers: describe a home job once, by chat or through your own AI assistant, add photos, and contractors bid in writing on the same scope, compared apples to apples, with no phone calls or home visits before you pick. Homeowners anywhere in the US can post a job; once you send it, InstaBids finds contractors to bid on it.\n\nThis OpenAPI 3.1.0 document describes strictly public, unauthenticated, read-only HTTP GET endpoints served on https://instabids.ai. Every endpoint returns physical dimensions, engineering sizing formulas, structured Open Home Quote Standard (OHQS) v1 scope metadata, installable UI component definitions, or dated public-record references — never invented dollar prices, contractor rankings, or private user data.",
      "version": "1.0.0",
      "contact": {
        "name": "InstaBids Labs, Inc.",
        "url": "https://instabids.ai",
        "email": "support@instabids.ai"
      },
      "license": {
        "name": "MIT",
        "identifier": "MIT"
      }
    },
    "servers": [
      {
        "url": "https://instabids.ai",
        "description": "Public read-only production host for InstaBids open data, calculators, shadcn/ui registry, and OHQS v1 resources."
      }
    ],
    "tags": [
      {
        "name": "Discovery",
        "description": "Machine-readable LLM overview and public index entry points."
      },
      {
        "name": "Calculators",
        "description": "Public JSON indexes and datasets for physical residential sizing calculators (zero invented prices)."
      },
      {
        "name": "UI Registry",
        "description": "Public shadcn/ui component registry manifest and individual installable component definitions under /us/r/."
      },
      {
        "name": "Scope Standards",
        "description": "Open Home Quote Standard (OHQS) v1 bilingual scope checklists, municipal permit coverage matrix, and bid-sheet builder data."
      },
      {
        "name": "Open Research",
        "description": "Dated primary-source public-record U.S. residential project research datasets."
      },
      {
        "name": "Syndication & Embeds",
        "description": "Atom syndication feed with WebSub hub and oEmbed JSON discovery for public pages."
      }
    ],
    "paths": {
      "/llms.txt": {
        "get": {
          "operationId": "getLlmsOverview",
          "summary": "Read the canonical llms.txt overview",
          "description": "Returns the canonical plain-text llms.txt overview for AI assistants, search agents, and coding tools describing InstaBids public resources and endpoints.",
          "tags": [
            "Discovery"
          ],
          "responses": {
            "200": {
              "description": "Plain-text llms.txt overview document.",
              "content": {
                "text/plain": {
                  "schema": {
                    "type": "string",
                    "description": "Markdown-formatted llms.txt overview text."
                  }
                }
              }
            }
          }
        }
      },
      "/us/feed.xml": {
        "get": {
          "operationId": "getAtomFeed",
          "summary": "Read the live Atom syndication feed",
          "description": "Returns the live Atom 1.0 XML feed containing up to 500 public entries with WebSub hub discovery links.",
          "tags": [
            "Syndication & Embeds"
          ],
          "responses": {
            "200": {
              "description": "Atom 1.0 XML document.",
              "content": {
                "application/atom+xml": {
                  "schema": {
                    "type": "string",
                    "description": "Atom 1.0 XML syndication feed."
                  }
                }
              }
            }
          }
        }
      },
      "/us/calculators/index.json": {
        "get": {
          "operationId": "getCalculatorIndex",
          "summary": "Read the public residential calculator index",
          "description": "Returns the structured JSON index of live physical residential sizing calculators, hub links, dataset links, and machine-readable metadata on instabids.ai.",
          "tags": [
            "Calculators"
          ],
          "responses": {
            "200": {
              "description": "Calculator index JSON document.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/CalculatorIndex"
                  }
                }
              }
            }
          }
        }
      },
      "/us/calculators/data.json": {
        "get": {
          "operationId": "getCalculatorDataset",
          "summary": "Read the public calculator standards and constants dataset",
          "description": "Returns physical sizing constants, state building-code references, canonical hub URLs, and explicit price-boundary disclaimers for residential calculators.",
          "tags": [
            "Calculators"
          ],
          "responses": {
            "200": {
              "description": "Calculator standards and constants JSON payload.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/CalculatorDataset"
                  }
                }
              }
            }
          }
        }
      },
      "/us/r/registry.json": {
        "get": {
          "operationId": "getShadcnRegistry",
          "summary": "Read the shadcn/ui calculator registry manifest",
          "description": "Returns the public shadcn/ui registry manifest listing installable zero-cookie residential calculator and OHQS scope form components served under /us/r/.",
          "tags": [
            "UI Registry"
          ],
          "responses": {
            "200": {
              "description": "shadcn/ui registry manifest JSON.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/ShadcnRegistry"
                  }
                }
              }
            }
          }
        }
      },
      "/us/r/{item}.json": {
        "get": {
          "operationId": "getShadcnRegistryItem",
          "summary": "Read a single shadcn/ui registry item definition",
          "description": "Returns a single shadcn/ui registry item JSON definition, including its files and registryDependencies, installable via npx shadcn@latest add https://instabids.ai/us/r/{item}.json.",
          "tags": [
            "UI Registry"
          ],
          "parameters": [
            {
              "name": "item",
              "in": "path",
              "required": true,
              "description": "Registry item slug from /us/r/registry.json.",
              "schema": {
                "type": "string",
                "enum": [
                  "home-calculator",
                  "ohqs-scope-form",
                  "concrete-calculator",
                  "paint-calculator",
                  "roof-squares-calculator",
                  "btu-hvac-sizing-calculator",
                  "gravel-calculator",
                  "drywall-calculator",
                  "fence-materials-calculator",
                  "deck-boards-calculator",
                  "attic-insulation-sizing-calculator"
                ]
              },
              "example": "concrete-calculator"
            }
          ],
          "responses": {
            "200": {
              "description": "Individual shadcn/ui registry item JSON.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/ShadcnRegistryItem"
                  }
                }
              }
            },
            "404": {
              "description": "Registry item slug not found."
            }
          }
        }
      },
      "/us/scope-checklists/coverage": {
        "get": {
          "operationId": "getScopeChecklistCoverage",
          "summary": "Read the OHQS v1 trade and municipal overlay coverage matrix",
          "description": "Returns the public HTML coverage matrix listing published Open Home Quote Standard (OHQS) v1 trade packs and municipal .gov permit overlays across U.S. jurisdictions.",
          "tags": [
            "Scope Standards"
          ],
          "responses": {
            "200": {
              "description": "HTML coverage matrix page.",
              "content": {
                "text/html": {
                  "schema": {
                    "type": "string",
                    "description": "Public HTML coverage matrix."
                  }
                }
              }
            }
          }
        }
      },
      "/us/scope-checklists/contractor-bid-sheet-builder/data.json": {
        "get": {
          "operationId": "getScopeChecklistBuilderData",
          "summary": "Read the OHQS v1 bid-sheet builder JSON dataset",
          "description": "Returns the public JSON data powering the Contractor Bid-Sheet Builder, including OHQS v1 schema version, pricing and publication policies, published trade packs, and municipal permit overlays.",
          "tags": [
            "Scope Standards"
          ],
          "responses": {
            "200": {
              "description": "OHQS v1 bid-sheet builder JSON dataset.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/ScopeChecklistBuilderData"
                  }
                }
              }
            }
          }
        }
      },
      "/us/research/state-of-us-home-projects-2027/data.json": {
        "get": {
          "operationId": "getHomeProjectsResearchData",
          "summary": "Read the 2027 U.S. Home Projects public-record research dataset",
          "description": "Returns the machine-readable JSON dataset behind the 2027 State of U.S. Home Projects study, citing dated primary-source U.S. Census and federal/state public records.",
          "tags": [
            "Open Research"
          ],
          "responses": {
            "200": {
              "description": "2027 U.S. Home Projects research JSON dataset.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/HomeProjectsResearchData"
                  }
                }
              }
            }
          }
        }
      },
      "/us/oembed": {
        "get": {
          "operationId": "getOembedMetadata",
          "summary": "Read oEmbed JSON metadata for a public instabids.ai URL",
          "description": "Returns oEmbed 1.0 JSON discovery metadata (title, dimensions, provider info, and iframe details) for a public instabids.ai calculator or open-tool URL.",
          "tags": [
            "Syndication & Embeds"
          ],
          "parameters": [
            {
              "name": "url",
              "in": "query",
              "required": true,
              "description": "Absolute public https://instabids.ai URL to inspect.",
              "schema": {
                "type": "string",
                "format": "uri"
              },
              "example": "https://instabids.ai/us/calculators/concrete-calculator"
            },
            {
              "name": "format",
              "in": "query",
              "required": false,
              "description": "Response format; json is supported.",
              "schema": {
                "type": "string",
                "enum": [
                  "json"
                ],
                "default": "json"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "oEmbed JSON metadata payload.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/OembedResponse"
                  }
                }
              }
            },
            "400": {
              "description": "Missing or unsupported target URL parameter."
            }
          }
        }
      }
    },
    "components": {
      "schemas": {
        "CalculatorIndex": {
          "type": "object",
          "description": "Public JSON index of live physical residential sizing calculators.",
          "required": [
            "schema_version",
            "provider",
            "index_url",
            "hub_url",
            "license"
          ],
          "properties": {
            "schema_version": {
              "type": "string"
            },
            "provider": {
              "type": "string"
            },
            "index_url": {
              "type": "string",
              "format": "uri"
            },
            "hub_url": {
              "type": "string",
              "format": "uri"
            },
            "mcp_schema_url": {
              "type": "string",
              "format": "uri"
            },
            "dataset_url": {
              "type": "string",
              "format": "uri"
            },
            "root_data_index_url": {
              "type": "string",
              "format": "uri"
            },
            "license": {
              "type": "string"
            }
          },
          "additionalProperties": true
        },
        "CalculatorDataset": {
          "type": "object",
          "description": "Public standards constants and reference dataset for residential sizing calculators.",
          "required": [
            "schemaVersion",
            "license",
            "tool",
            "canonicalHub",
            "updated",
            "priceDisclaimer"
          ],
          "properties": {
            "schemaVersion": {
              "type": "string"
            },
            "license": {
              "type": "string"
            },
            "tool": {
              "type": "string"
            },
            "canonicalHub": {
              "type": "string",
              "format": "uri"
            },
            "updated": {
              "type": "string"
            },
            "priceDisclaimer": {
              "type": "string"
            },
            "standardsConstants": {
              "type": "object"
            },
            "stateBuildingCodes": {
              "type": [
                "object",
                "array"
              ]
            }
          },
          "additionalProperties": true
        },
        "ShadcnRegistry": {
          "type": "object",
          "description": "Public shadcn/ui registry manifest served at /us/r/registry.json.",
          "required": [
            "$schema",
            "name",
            "homepage",
            "items"
          ],
          "properties": {
            "$schema": {
              "type": "string",
              "format": "uri"
            },
            "name": {
              "type": "string"
            },
            "homepage": {
              "type": "string",
              "format": "uri"
            },
            "items": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ShadcnRegistryItemSummary"
              }
            }
          },
          "additionalProperties": true
        },
        "ShadcnRegistryItemSummary": {
          "type": "object",
          "required": [
            "name",
            "type",
            "title",
            "description"
          ],
          "properties": {
            "name": {
              "type": "string"
            },
            "type": {
              "type": "string"
            },
            "title": {
              "type": "string"
            },
            "description": {
              "type": "string"
            }
          },
          "additionalProperties": true
        },
        "ShadcnRegistryItem": {
          "type": "object",
          "description": "Individual shadcn/ui registry item definition served at /us/r/{item}.json.",
          "required": [
            "$schema",
            "name",
            "type",
            "title",
            "description",
            "files"
          ],
          "properties": {
            "$schema": {
              "type": "string",
              "format": "uri"
            },
            "name": {
              "type": "string"
            },
            "type": {
              "type": "string"
            },
            "title": {
              "type": "string"
            },
            "description": {
              "type": "string"
            },
            "author": {
              "type": "string"
            },
            "registryDependencies": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "files": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "path": {
                    "type": "string"
                  },
                  "type": {
                    "type": "string"
                  },
                  "target": {
                    "type": "string"
                  },
                  "content": {
                    "type": "string"
                  }
                },
                "additionalProperties": true
              }
            }
          },
          "additionalProperties": true
        },
        "ScopeChecklistBuilderData": {
          "type": "object",
          "description": "OHQS v1 scope checklist and municipal permit coverage dataset.",
          "required": [
            "standard",
            "schema_version",
            "license",
            "canonical_url",
            "coverage_matrix_url"
          ],
          "properties": {
            "standard": {
              "type": "string"
            },
            "schema_version": {
              "type": "string"
            },
            "license": {
              "type": "string"
            },
            "canonical_url": {
              "type": "string",
              "format": "uri"
            },
            "coverage_matrix_url": {
              "type": "string",
              "format": "uri"
            },
            "updated_on": {
              "type": "string"
            },
            "pricing_policy": {
              "type": "string"
            },
            "publication_policy": {
              "type": "string"
            }
          },
          "additionalProperties": true
        },
        "HomeProjectsResearchData": {
          "type": "object",
          "description": "2027 U.S. Home Projects public-record research JSON dataset.",
          "required": [
            "schema_version",
            "provider",
            "dataset",
            "canonical_url",
            "license"
          ],
          "properties": {
            "schema_version": {
              "type": "string"
            },
            "provider": {
              "type": "string"
            },
            "dataset": {
              "type": "string"
            },
            "canonical_url": {
              "type": "string",
              "format": "uri"
            },
            "license": {
              "type": "string"
            },
            "sources_last_read": {
              "type": "string"
            },
            "published_date": {
              "type": "string"
            }
          },
          "additionalProperties": true
        },
        "OembedResponse": {
          "type": "object",
          "description": "Standard oEmbed 1.0 JSON response for a public instabids.ai page.",
          "required": [
            "version",
            "type",
            "provider_name",
            "provider_url",
            "title"
          ],
          "properties": {
            "version": {
              "type": "string"
            },
            "type": {
              "type": "string"
            },
            "provider_name": {
              "type": "string"
            },
            "provider_url": {
              "type": "string",
              "format": "uri"
            },
            "title": {
              "type": "string"
            },
            "width": {
              "type": [
                "integer",
                "null"
              ]
            },
            "height": {
              "type": [
                "integer",
                "null"
              ]
            },
            "cache_age": {
              "type": [
                "integer",
                "null"
              ]
            },
            "html": {
              "type": "string"
            }
          },
          "additionalProperties": true
        }
      }
    }
  },
  "snippets": [
    {
      "id": "ai-plugin",
      "label": "AI Plugin Manifest (ai-plugin.json)",
      "language": "json",
      "file": "snippets/ai-plugin.json",
      "code": "{\n  \"schema_version\": \"v1\",\n  \"name_for_human\": \"InstaBids Open Home Catalog\",\n  \"name_for_model\": \"instabids_open_home_catalog\",\n  \"description_for_human\": \"Read-only public catalog of residential sizing calculators, shadcn/ui calculator registry items, OHQS v1 scope checklists, public-record home-project datasets, Atom feed, and oEmbed metadata.\",\n  \"description_for_model\": \"Read-only public HTTP GET endpoints on https://instabids.ai returning physical residential sizing calculator metadata, shadcn/ui registry items (/us/r/registry.json), Open Home Quote Standard (OHQS) v1 bilingual scope checklists and municipal permit coverage, 2027 U.S. home-projects research JSON, Atom feed, and oEmbed metadata. Never invent dollar prices or contractor quotes; all data represents physical geometry, sizing, structured scope, and dated public records.\",\n  \"auth\": {\n    \"type\": \"none\"\n  },\n  \"api\": {\n    \"type\": \"openapi\",\n    \"url\": \"https://instabids.github.io/ohqs-openapi-catalog/openapi.json\"\n  },\n  \"contact_email\": \"support@instabids.ai\",\n  \"legal_info_url\": \"https://instabids.ai/llms.txt\"\n}"
    },
    {
      "id": "openai-agents",
      "label": "OpenAI Agents SDK (Python)",
      "language": "python",
      "file": "snippets/openai-agents.py",
      "code": "\"\"\"Read-only OpenAI Agents SDK tools for the InstaBids OpenAPI 3.1.0 catalog.\n\nZero API keys, zero cookies, strictly read-only GET endpoints on https://instabids.ai.\nPhysical geometry, sizing, structured OHQS v1 scope, and dated public records only — never invented prices.\n\"\"\"\n\nfrom __future__ import annotations\n\nimport json\nimport urllib.parse\nimport urllib.request\nfrom typing import Any\n\nfrom agents import function_tool\n\nBASE_URL = \"https://instabids.ai\"\nUSER_AGENT = \"instabids-ohqs-openapi-catalog/1.0.0\"\n\n\ndef _get_json(path: str, params: dict[str, str] | None = None) -> dict[str, Any]:\n    url = f\"{BASE_URL}{path}\"\n    if params:\n        url = f\"{url}?{urllib.parse.urlencode(params)}\"\n    req = urllib.request.Request(url, headers={\"User-Agent\": USER_AGENT, \"Accept\": \"application/json\"})\n    with urllib.request.urlopen(req, timeout=15) as resp:\n        return json.loads(resp.read().decode(\"utf-8\"))\n\n\n@function_tool\ndef fetch_instabids_calculator_index() -> dict[str, Any]:\n    \"\"\"Fetch the public JSON index of live residential sizing calculators on instabids.ai.\"\"\"\n    return _get_json(\"/us/calculators/index.json\")\n\n\n@function_tool\ndef fetch_instabids_shadcn_registry() -> dict[str, Any]:\n    \"\"\"Fetch the public shadcn/ui registry manifest (/us/r/registry.json) for installable calculator embeds.\"\"\"\n    return _get_json(\"/us/r/registry.json\")\n\n\n@function_tool\ndef fetch_instabids_ohqs_scope_data() -> dict[str, Any]:\n    \"\"\"Fetch the public OHQS v1 bilingual scope checklist and municipal permit coverage dataset.\"\"\"\n    return _get_json(\"/us/scope-checklists/contractor-bid-sheet-builder/data.json\")\n\n\n@function_tool\ndef fetch_instabids_oembed(target_url: str) -> dict[str, Any]:\n    \"\"\"Fetch oEmbed JSON metadata for a public instabids.ai calculator or tool page.\"\"\"\n    return _get_json(\"/us/oembed\", {\"url\": target_url, \"format\": \"json\"})"
    },
    {
      "id": "claude-mcp",
      "label": "Anthropic Claude MCP (TypeScript)",
      "language": "typescript",
      "file": "snippets/claude-mcp-tools.ts",
      "code": "/**\n * Read-only Anthropic Claude MCP server tools for the InstaBids OpenAPI 3.1.0 catalog.\n * Zero API keys, zero cookies, strictly read-only GET endpoints on https://instabids.ai.\n */\n\nimport { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport { z } from \"zod\";\n\nconst BASE_URL = \"https://instabids.ai\";\n\nasync function fetchJson(path: string): Promise<unknown> {\n  const res = await fetch(`${BASE_URL}${path}`, {\n    headers: { Accept: \"application/json\", \"User-Agent\": \"instabids-ohqs-openapi-catalog/1.0.0\" },\n  });\n  if (!res.ok) {\n    throw new Error(`HTTP ${res.status} fetching ${path}`);\n  }\n  return res.json();\n}\n\nconst server = new McpServer({\n  name: \"instabids-open-home-catalog\",\n  version: \"1.0.0\",\n});\n\nserver.tool(\n  \"get_calculator_index\",\n  \"Read the public JSON index of live residential sizing calculators on instabids.ai (physical quantities only; no dollar prices).\",\n  {},\n  async () => {\n    const data = await fetchJson(\"/us/calculators/index.json\");\n    return { content: [{ type: \"text\", text: JSON.stringify(data, null, 2) }] };\n  }\n);\n\nserver.tool(\n  \"get_shadcn_registry\",\n  \"Read the public shadcn/ui component registry manifest at /us/r/registry.json.\",\n  {},\n  async () => {\n    const data = await fetchJson(\"/us/r/registry.json\");\n    return { content: [{ type: \"text\", text: JSON.stringify(data, null, 2) }] };\n  }\n);\n\nserver.tool(\n  \"get_shadcn_registry_item\",\n  \"Read a single shadcn/ui calculator registry item definition by slug from /us/r/{item}.json.\",\n  { item: z.string().regex(/^[a-z0-9-]+$/) },\n  async ({ item }) => {\n    const data = await fetchJson(`/us/r/${encodeURIComponent(item)}.json`);\n    return { content: [{ type: \"text\", text: JSON.stringify(data, null, 2) }] };\n  }\n);\n\nserver.tool(\n  \"get_ohqs_scope_data\",\n  \"Read the public OHQS v1 bilingual scope checklist and municipal permit coverage JSON dataset.\",\n  {},\n  async () => {\n    const data = await fetchJson(\"/us/scope-checklists/contractor-bid-sheet-builder/data.json\");\n    return { content: [{ type: \"text\", text: JSON.stringify(data, null, 2) }] };\n  }\n);\n\nconst transport = new StdioServerTransport();\nawait server.connect(transport);"
    },
    {
      "id": "langchain",
      "label": "LangChain Tools (Python)",
      "language": "python",
      "file": "snippets/langchain-tools.py",
      "code": "\"\"\"Read-only LangChain tools for the InstaBids OpenAPI 3.1.0 catalog.\n\nZero API keys, zero cookies, strictly read-only GET endpoints on https://instabids.ai.\n\"\"\"\n\nfrom __future__ import annotations\n\nimport json\nimport urllib.request\nfrom typing import Any\n\nfrom langchain_core.tools import tool\n\nBASE_URL = \"https://instabids.ai\"\n\n\ndef _fetch_json(path: str) -> dict[str, Any]:\n    req = urllib.request.Request(\n        f\"{BASE_URL}{path}\",\n        headers={\"Accept\": \"application/json\", \"User-Agent\": \"instabids-ohqs-openapi-catalog/1.0.0\"},\n    )\n    with urllib.request.urlopen(req, timeout=15) as response:\n        return json.loads(response.read().decode(\"utf-8\"))\n\n\n@tool\ndef instabids_calculator_index() -> dict[str, Any]:\n    \"\"\"Retrieve the public JSON index of residential sizing calculators on instabids.ai.\"\"\"\n    return _fetch_json(\"/us/calculators/index.json\")\n\n\n@tool\ndef instabids_shadcn_registry() -> dict[str, Any]:\n    \"\"\"Retrieve the public shadcn/ui registry manifest (/us/r/registry.json).\"\"\"\n    return _fetch_json(\"/us/r/registry.json\")\n\n\n@tool\ndef instabids_ohqs_scope_data() -> dict[str, Any]:\n    \"\"\"Retrieve the public OHQS v1 scope checklist and municipal permit coverage JSON.\"\"\"\n    return _fetch_json(\"/us/scope-checklists/contractor-bid-sheet-builder/data.json\")\n\n\n@tool\ndef instabids_research_dataset() -> dict[str, Any]:\n    \"\"\"Retrieve the 2027 U.S. Home Projects public-record research JSON dataset.\"\"\"\n    return _fetch_json(\"/us/research/state-of-us-home-projects-2027/data.json\")"
    },
    {
      "id": "crewai",
      "label": "CrewAI Tools (Python)",
      "language": "python",
      "file": "snippets/crewai-tools.py",
      "code": "\"\"\"Read-only CrewAI tools for the InstaBids OpenAPI 3.1.0 catalog.\n\nZero API keys, zero cookies, strictly read-only GET endpoints on https://instabids.ai.\n\"\"\"\n\nfrom __future__ import annotations\n\nimport json\nimport urllib.request\nfrom typing import Type\n\nfrom crewai.tools import BaseTool\nfrom pydantic import BaseModel, Field\n\nBASE_URL = \"https://instabids.ai\"\n\n\nclass RegistryItemInput(BaseModel):\n    item: str = Field(\n        default=\"concrete-calculator\",\n        description=\"Slug of a public shadcn/ui item listed in https://instabids.ai/us/r/registry.json.\",\n    )\n\n\nclass InstabidsShadcnRegistryItemTool(BaseTool):\n    name: str = \"instabids_shadcn_registry_item\"\n    description: str = (\n        \"Reads a single public shadcn/ui calculator component definition from \"\n        \"https://instabids.ai/us/r/{item}.json with zero API keys.\"\n    )\n    args_schema: Type[BaseModel] = RegistryItemInput\n\n    def _run(self, item: str = \"concrete-calculator\") -> str:\n        safe = \"\".join(ch for ch in item if ch.isalnum() or ch == \"-\")\n        req = urllib.request.Request(\n            f\"{BASE_URL}/us/r/{safe}.json\",\n            headers={\"Accept\": \"application/json\", \"User-Agent\": \"instabids-ohqs-openapi-catalog/1.0.0\"},\n        )\n        with urllib.request.urlopen(req, timeout=15) as response:\n            payload = json.loads(response.read().decode(\"utf-8\"))\n        return json.dumps(payload, indent=2)\n\n\nclass InstabidsOhqsScopeDataTool(BaseTool):\n    name: str = \"instabids_ohqs_scope_data\"\n    description: str = (\n        \"Reads the public Open Home Quote Standard (OHQS) v1 scope checklist and municipal \"\n        \"permit coverage JSON from https://instabids.ai/us/scope-checklists/contractor-bid-sheet-builder/data.json.\"\n    )\n\n    def _run(self) -> str:\n        req = urllib.request.Request(\n            f\"{BASE_URL}/us/scope-checklists/contractor-bid-sheet-builder/data.json\",\n            headers={\"Accept\": \"application/json\", \"User-Agent\": \"instabids-ohqs-openapi-catalog/1.0.0\"},\n        )\n        with urllib.request.urlopen(req, timeout=15) as response:\n            payload = json.loads(response.read().decode(\"utf-8\"))\n        return json.dumps(payload, indent=2)"
    }
  ]
};
