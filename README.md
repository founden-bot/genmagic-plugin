# GenMagic Plugin & Remote MCP Server (Claude, Cursor, Codex, Gemini CLI)

Generate **AI video** (Wan 3.0, Seedance 2.0 & 2.5, Veo 3.1, HappyWan, Gemini Omni 1.2 Flash, Runway, Grok Imagine), **product & marketing images** (Nano Banana 2.1/Pro/3, GPT Image 2.6, FLUX 3.1, Seedream 5.5), **transparent background cutouts & editable SVG vectors** (Recraft), **voiceovers**, and **music** (Google Lyria 4 & 3) across **450+ live AI models** from one pay-as-you-go balance inside Claude.ai, Claude Desktop, Claude Code, Cursor, Codex, and Gemini CLI.

## Remote MCP Server

- **OAuth custom connector (Claude.ai, Claude Desktop, ChatGPT):** `https://genmagic.co/api/mcp/connect` (Streamable HTTP, OAuth 2.1 with PKCE, zero JSON config required). Setup guide: [genmagic.co/claude](https://genmagic.co/claude).
- **Gemini CLI & Google ADK guide:** [genmagic.co/gemini](https://genmagic.co/gemini) (`pip install google-adk-genmagic` / `npm install google-adk-genmagic`).
- **Bearer-key MCP endpoint (Claude Code, Cursor, VS Code, Windsurf, Gemini CLI):** `https://genmagic.co/api/mcp` with `Authorization: Bearer gm_live_<key>`. Get a key with **$0.50 free starter credit** at [genmagic.co/get-api-key](https://genmagic.co/get-api-key).
- **Live JSON model catalog (no auth required):** `GET https://genmagic.co/api/v1/models`

## Install

- **Claude Code:** `claude plugin marketplace add https://github.com/founden-bot/genmagic-plugin.git`, then `claude plugin install genmagic@genmagic-media`.
- **Claude.ai / Claude Desktop (60-second custom connector):** Open **Customize > Connectors > + Add > Add custom connector**, paste `https://genmagic.co/api/mcp/connect`, and click **Connect**.
- **Codex:** `codex plugin marketplace add https://github.com/founden-bot/genmagic-plugin.git`, then install GenMagic from the plugin list.
- **Cursor / VS Code / Agent Skills:** `npx skills add https://genmagic.co/` or add `https://genmagic.co/api/mcp` as an HTTP MCP server.
- **Local stdio MCP (`genmagic-mcp@1.1.0`, Official MCP Registry `co.genmagic/genmagic-mcp`):** `uvx genmagic-mcp` (PyPI) or `npx -y genmagic-mcp` (npm) with `create_batch` / `get_batch` (1-12 items pay-as-you-go, up to 100 on any monthly plan) and `estimate_only: true` dry-run pricing.
- **External Media Workflows (same balance):** [Batch Video & Image API](https://genmagic.co/batch-video-api), [ComfyUI nodes](https://genmagic.co/comfyui) (`comfy node install genmagic`), [n8n verified node](https://genmagic.co/n8n) (`n8n-nodes-genmagic@0.2.0` with Batch resource), [Make.com app](https://genmagic.co/make), [Dify Marketplace plugin](https://genmagic.co/dify), [Zapier](https://genmagic.co/zapier), and [HighLevel](https://genmagic.co/highlevel).

## Launching what you just built?

The `product-launch-film` skill makes a launch video of a site or app that is already online, from its web address: the real screens, name, logo and words, and nothing generated. It is made and watched free on [genmagic.co/launch-video-maker](https://genmagic.co/launch-video-maker?utm_source=github&utm_medium=plugin-readme) without an account or a key; the files (1920x1080, 1080x1080, 1080x1920, four gallery pictures for Product Hunt, a poster and the logo) are $29 once.

## Pay-As-You-Go Pricing & Team/Agency Plans (No Subscription Required)

Every generation is billed per asset from one shared USD balance (**$5 minimum top-up**, **never expires**, **$0 charged on failed renders**, **$0.50 free verified starter credit**):

- **AI Video:** [Pay-as-you-go AI video](https://genmagic.co/pay-as-you-go-ai-video-generator) (Wan 3.0, Veo 3.1, Seedance 2.0 & 2.5, HappyWan, Grok Imagine, Runway) | [Per-second video API pricing](https://genmagic.co/video-api-pricing)
- **AI Images, Cutouts & SVGs:** [Pay-as-you-go AI images](https://genmagic.co/pay-as-you-go-ai-image-generator) | [E-commerce Product Photos](https://genmagic.co/product-photos) | [Recraft Background Removal API](https://genmagic.co/background-removal-api) ($0.015/cutout) | [Recraft Editable SVG API](https://genmagic.co/svg-api)
- **UGC Video Ads & E-commerce:** [AI UGC Video Ads](https://genmagic.co/ugc-ads) | [Shopify Product Photos & Clips](https://genmagic.co/shopify) | [2027 Pay-As-You-Go Creator, E-commerce & Agency Guide](https://genmagic.co/blog/pay-as-you-go-ai-video-ecommerce-ads-agencies-2027)
- **Audio & Music:** [Google Lyria 4 & 3 music](https://genmagic.co/pay-as-you-go/lyria) | [Pay-as-you-go AI voiceovers](https://genmagic.co/pay-as-you-go-ai-voice-generator)

| Plan | Monthly (+12% free credit) | Annual (2 months free, 12 months upfront) | Highlights |
| --- | --- | --- | --- |
| **Pro** | $18/mo ($20 credit) | $180/yr ($240 upfront credit) | +12% Auto Top-Up refills, VAT/tax-ID invoices |
| **Studio** | $49/mo ($55 credit) | **$490/yr ($588 upfront credit)** | Full annual pool upfront, zero monthly reset, up to 25 free team seats |
| **Team & Agency** | $149/mo ($167 credit) | **$1,490/yr ($1,788 upfront credit)** | Zero monthly reset, up to 25 free team seats, [White-Label API](https://genmagic.co/white-label-ai-video-api) |

- **Agencies & production studios:** [genmagic.co/agencies](https://genmagic.co/agencies)
- **Developer docs & OpenAI-compatible REST API:** [genmagic.co/developers](https://genmagic.co/developers)
- **Privacy:** prompts and reference images are sent to GenMagic to generate media ([genmagic.co/legal/privacy](https://genmagic.co/legal/privacy)). Support: `hello@genmagic.co`.
