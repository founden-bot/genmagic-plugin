# Multi-Agent SDKs & Official MCP Batch Video Starter (`v1.1.0` / `v0.5.0`)

Every GenMagic agent integration shares the exact same `GENMAGIC_API_KEY`, prepaid balance ($0.50 free verified starter credit, top-ups from $5, $0 on failed renders), and Batch Video & Image API (`/api/v1/batches`, up to 12 items pay-as-you-go or 100 items on Pro/Studio/Team monthly plans).

## 1. Official MCP Registry (`co.genmagic/genmagic-mcp` v1.1.0)

```bash
# Claude Code (npm stdio)
claude mcp add genmagic -e GENMAGIC_API_KEY=gm_live_YOUR_KEY -- npx -y genmagic-mcp

# Python uvx (PyPI genmagic-mcp@1.1.0)
uvx genmagic-mcp
```

Or connect via hosted Streamable HTTP MCP (zero install):
- API key auth: `https://genmagic.co/api/mcp` (`Authorization: Bearer gm_live_YOUR_KEY`)
- OAuth 2.1 custom connector (Claude.ai, Claude Desktop): `https://genmagic.co/api/mcp/connect`

## 2. TypeScript / JavaScript Agent SDKs (all live on npm)

| Framework | Package (Live Version) | Install |
| --- | --- | --- |
| Official SDK & CLI | `genmagic@0.5.0` | `npm install genmagic` |
| Vercel AI SDK | `genmagic-ai-provider@0.2.1` | `npm install genmagic-ai-provider` |
| TanStack AI | `genmagic-tanstack-ai@0.2.0` | `npm install genmagic-tanstack-ai` |
| LangChain.js / LangGraph | `langchain-genmagic@1.1.0` | `npm install langchain-genmagic` |
| OpenAI Agents SDK (JS) | `openai-agents-genmagic@1.1.0` | `npm install openai-agents-genmagic` |
| Claude Agent SDK | `claude-agent-sdk-genmagic@1.1.0` | `npm install claude-agent-sdk-genmagic` |
| Mastra | `mastra-genmagic@1.1.0` | `npm install mastra-genmagic` |
| LlamaIndex.TS | `llamaindex-genmagic@1.1.0` | `npm install llamaindex-genmagic` |
| Google ADK (JS) | `google-adk-genmagic@1.1.0` | `npm install google-adk-genmagic` |
| Pi Coding Agent | `genmagic-pi@0.2.0` | `npm install genmagic-pi` |

## 3. Python Agent SDKs (all live on PyPI)

| Framework | Package (Live Version) | Install |
| --- | --- | --- |
| Official Python SDK & CLI | `genmagic@0.5.1` | `pip install "genmagic>=0.5.1"` |
| Local MCP Server (Python) | `genmagic-mcp@1.1.0` | `uvx genmagic-mcp` |
| LangChain / LangGraph | `langchain-genmagic@1.1.0` | `pip install "langchain-genmagic>=1.1.0"` |
| OpenAI Agents SDK (Py) | `openai-agents-genmagic@1.1.0` | `pip install "openai-agents-genmagic>=1.1.0"` |
| CrewAI | `crewai-genmagic@1.1.0` | `pip install "crewai-genmagic>=1.1.0"` |
| Pydantic AI | `pydantic-ai-genmagic@1.1.0` | `pip install "pydantic-ai-genmagic>=1.1.0"` |
| Agno | `agno-genmagic@1.1.0` | `pip install "agno-genmagic>=1.1.0"` |
| Google ADK (Py) | `google-adk-genmagic@1.1.0` | `pip install "google-adk-genmagic>=1.1.0"` |

## 4. Recommended Two-Step Guardrail Prompt for Agents

Give any connected agent this instruction so it never overspends on multi-clip runs:

```text
1. Call create_batch with estimate_only: true and max_total_cents: 500 first.
2. Report the model, resolution, duration, and exact estimated_total_cents vs balance_cents.
3. Only call create_batch without estimate_only once approved, then poll get_batch until completed.
```
