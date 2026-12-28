# OHQS OpenAPI 3.1.0 & AI Agent Action Catalog

> InstaBids is an AI-run marketplace for homeowners and property managers: describe a home job once, by chat or through your own AI assistant, add photos, and contractors bid in writing on the same scope, compared apples to apples, with no phone calls or home visits before you pick.

Homeowners anywhere in the US can post a job; once you send it, InstaBids finds contractors to bid on it.

**Interactive Explorer (GitHub Pages):** [instabids.github.io/ohqs-openapi-catalog](https://instabids.github.io/ohqs-openapi-catalog/)

Direct machine-readable OpenAPI 3.1.0 URLs:

- **OpenAPI 3.1.0 JSON:** `https://instabids.github.io/ohqs-openapi-catalog/openapi.json`
- **OpenAPI 3.1.0 YAML:** `https://instabids.github.io/ohqs-openapi-catalog/openapi.yaml`

---

## Included Public Read-Only Endpoints (`https://instabids.ai`)

Every endpoint in [`spec/openapi.json`](spec/openapi.json) and [`spec/openapi.yaml`](spec/openapi.yaml) is strictly **read-only HTTP `GET`**, unauthenticated, cookie-free, and serves physical residential sizing metadata, installable `shadcn/ui` definitions, structured Open Home Quote Standard (OHQS) v1 scope data, or dated public-record references — **never invented dollar prices or private user records**.

| Method & Path | Operation ID | Media Type | Purpose |
| --- | --- | --- | --- |
| `GET /llms.txt` | `getLlmsOverview` | `text/plain` | Canonical LLM & agent overview of public endpoints |
| `GET /us/feed.xml` | `getAtomFeed` | `application/atom+xml` | Live Atom 1.0 feed (500 entries + WebSub hub) |
| `GET /us/calculators/index.json` | `getCalculatorIndex` | `application/json` | Public JSON index of live physical residential sizing calculators |
| `GET /us/calculators/data.json` | `getCalculatorDataset` | `application/json` | Public calculator standards constants and reference dataset |
| `GET /us/r/registry.json` | `getShadcnRegistry` | `application/json` | Public `shadcn/ui` registry manifest (11 installable items) |
| `GET /us/r/{item}.json` | `getShadcnRegistryItem` | `application/json` | Individual `shadcn/ui` registry item definition by slug |
| `GET /us/scope-checklists/coverage` | `getScopeChecklistCoverage` | `text/html` | OHQS v1 trade pack & municipal `.gov` permit overlay coverage matrix |
| `GET /us/scope-checklists/contractor-bid-sheet-builder/data.json` | `getScopeChecklistBuilderData` | `application/json` | OHQS v1 bilingual scope checklist & municipal permit builder dataset |
| `GET /us/research/state-of-us-home-projects-2027/data.json` | `getHomeProjectsResearchData` | `application/json` | 2027 U.S. Home Projects dated public-record research JSON |
| `GET /us/oembed` | `getOembedMetadata` | `application/json` | oEmbed 1.0 JSON metadata for public `instabids.ai` tool URLs |

---

## Zero-Key AI Agent Integration Snippets

Ready-to-use read-only tool wrappers live in [`snippets/`](snippets/):

- [`snippets/ai-plugin.json`](snippets/ai-plugin.json) — OpenAPI Action / AI Plugin manifest (`auth.type: "none"`)
- [`snippets/openai-agents.py`](snippets/openai-agents.py) — OpenAI Agents SDK `@function_tool` wrappers
- [`snippets/claude-mcp-tools.ts`](snippets/claude-mcp-tools.ts) — Anthropic Claude Model Context Protocol (`McpServer`) read-only tools
- [`snippets/langchain-tools.py`](snippets/langchain-tools.py) — LangChain `@tool` wrappers
- [`snippets/crewai-tools.py`](snippets/crewai-tools.py) — CrewAI `BaseTool` wrappers

Example `curl` smoke check:

```bash
curl -sS https://instabids.ai/us/r/registry.json | head -c 400
```

---

## Local Validation & Sync

```bash
python3 scripts/sync_artifacts.py
python3 tests/validate_catalog.py
```

The GitHub Actions workflow (`.github/workflows/ci.yml`) validates both `spec/openapi.json` and `spec/openapi.yaml` against `openapi-spec-validator` (OpenAPI 3.1.0), enforces strict read-only `GET`-only policies, confirms DOM-safe static site hygiene (zero `innerHTML`, zero cookies/storage, zero runtime external fetches), and parses all browser scripts with Node 22 `vm.Script`.

---

## License

[MIT License](LICENSE) — © 2026 InstaBids Labs, Inc. ([instabids.ai](https://instabids.ai))
