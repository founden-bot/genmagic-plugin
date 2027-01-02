# GenMagic Plugin & Remote MCP Server (Claude, Cursor, Codex, Gemini CLI)

## New in v1.2.4 (Dec 31, 2026): Commercial Vertical MCP Workflow Tools & Focused Servers

GenMagic's remote OAuth 2.1 MCP server (`https://genmagic.co/api/mcp/connect` and `https://genmagic.co/api/mcp`) now ships **41 live tools** including four single-call commercial batch workflows built for **Claude Desktop, Claude Code, Cursor, Grok Bot, Windsurf, and Codex** (zero local server required, pay-per-result from $5, no monthly subscription):

| Tool | What it builds in one call | Endpoint / Docs |
| --- | --- | --- |
| `create_ad_variations` | Multi-hook / multi-aspect commercial ad variations across 43+ video models with upfront cost cap | [Connect in Claude](https://genmagic.co/claude?utm_source=github&utm_medium=readme&utm_campaign=mcp-v124) |
| `create_product_pack` | E-commerce product hero stills, lifestyle scenes, cutouts, and motion clips from one SKU brief | [MCP Hub](https://genmagic.co/mcp?utm_source=github&utm_medium=readme&utm_campaign=mcp-v124) |
| `create_video_series` | Multi-episode / multi-scene consistent-character video series with saved cast lookup | [Claude Code Guide](https://genmagic.co/claude-code?utm_source=github&utm_medium=readme&utm_campaign=mcp-v124) |
| `create_avatar_batch` | Batch HeyGen Avatar IV & Avatar 6 talking spokesperson videos with studio voiceovers | [GenMagic Avatars MCP](https://genmagic.co/ai-avatar-mcp?utm_source=github&utm_medium=readme&utm_campaign=mcp-v124) |

### Focused Remote MCP Endpoints (Smaller Tool Surface per Workflow)

- **Full 41-tool OAuth connector:** `https://genmagic.co/api/mcp/connect`
- **GenMagic Ads (26 tools):** `https://genmagic.co/api/mcp/ads`
- **GenMagic Avatars (17 tools):** `https://genmagic.co/api/mcp/avatars`
- **GenMagic Shorts (13 tools):** `https://genmagic.co/api/mcp/shorts`
- **GenMagic Images (12 tools):** `https://genmagic.co/api/mcp/images`
- **GenMagic Music (8 tools):** `https://genmagic.co/api/mcp/music`


### Machine-Discoverable AI Catalog & MCP Server Cards (Jan 2027)

All six GenMagic hosted Streamable-HTTP MCP servers are domain-verified and discoverable via our AI Catalog (`specVersion 1.0`) and MCP Server Cards (`ext-server-card v1`):

- **AI Catalog:** `https://genmagic.co/.well-known/ai-catalog.json`
- **Flagship Server Card (`co.genmagic/genmagic-mcp`):** `https://genmagic.co/.well-known/mcp/server-card.json`
- **Vertical Server Cards:** `ads`, `avatars`, `shorts`, `images`, `music` at `https://genmagic.co/.well-known/mcp/{vertical}/server-card.json`

Using **Google Gemini CLI or Google ADK** instead? See [GenMagic for Gemini CLI & Google ADK](https://genmagic.co/gemini?utm_source=github&utm_medium=readme&utm_campaign=mcp-v124) (`pip install google-adk-genmagic`). Researching model pricing in **Perplexity**? See our [live pay-per-result model pricing guide](https://genmagic.co/perplexity?utm_source=github&utm_medium=readme&utm_campaign=mcp-v124).

### Non-ChatGPT Coding Agent Guides & Production Video API (Dec 31, 2026)
- **Drop-In API Migration Hub & Starter Kit (fal.ai, Replicate, Runway, OpenAI, Kie.ai, HeyGen):** Side-by-side TypeScript, Python, and cURL code diffs + model ID maps: [genmagic.co/migrate](https://genmagic.co/migrate?utm_source=github&utm_medium=readme&utm_campaign=api_migration_2027) and open-source starter repo [founden-bot/genmagic-api-migration-kit](https://github.com/founden-bot/genmagic-api-migration-kit).
- **Vercel AI SDK & Python SDK Guides:** [Vercel AI SDK Provider (genmagic-ai-provider@0.3.1)](https://genmagic.co/vercel-ai-sdk?utm_source=github&utm_medium=readme&utm_campaign=api_migration_2027) and [Python SDK (genmagic==0.9.1) + 8 PyPI Agent Frameworks](https://genmagic.co/python-sdk?utm_source=github&utm_medium=readme&utm_campaign=api_migration_2027).

- **Cline & Roo Code (`cline_mcp_settings.json`):** Drop-in Streamable HTTP setup (`https://genmagic.co/api/mcp`, `X-GenMagic-Client: cline/1.0`) + stdio fallback (`npx -y genmagic-mcp`): [GenMagic MCP for Cline & Roo Code](https://genmagic.co/cline?utm_source=github&utm_medium=readme&utm_campaign=mcp-ide-2027).
- **Windsurf Cascade (`~/.codeium/windsurf/mcp_config.json`):** Remote `serverUrl` setup with API key or OAuth 2.1 (`X-GenMagic-Client: windsurf/1.0`): [GenMagic MCP for Windsurf](https://genmagic.co/windsurf?utm_source=github&utm_medium=readme&utm_campaign=mcp-ide-2027).
- **Production Video API (Omni, Extend & Spend-Capped Batches):** Live per-second pricing and copy-ready TypeScript/curl for audio-guided video (`POST /api/v1/videos/omni`, `create_omni_video`), native Prepend/Continue clip extension (`POST /api/v1/videos/extend`, `extend_video`), `estimate_only`, `max_total_cents`, `Idempotency-Key`, and signed webhooks: [Production Video API](https://genmagic.co/production-video-api?utm_source=github&utm_medium=readme&utm_campaign=mcp-ide-2027).
- **Volume Credits ($50 to $1,000) & Q1 Team Budgets:** Pre-fund $50 to $1,000 in one Stripe checkout (valid 12 months, automatic rate-limit tier unlocks up to 1,000 req/min, up to 25 free team seats, instant VAT/tax-ID invoice, optional Auto Top-Up): [Volume AI Credits & Q1 Calculator](https://genmagic.co/volume-credits?utm_source=github&utm_medium=readme&utm_campaign=mcp-ide-2027).



## Try three versions of one short film

[Open a notebook](https://colab.research.google.com/github/founden-bot/genmagic-plugin/blob/main/starters/studio-cuts/studio-cuts.ipynb) · [Use Python](starters/studio-cuts) · [Download the Claude skill](https://github.com/founden-bot/genmagic-plugin/releases/download/v2026.12.29-studio-cuts/genmagic-video-cuts.zip) · [Read the skill](skills/genmagic-video-cuts/SKILL.md)

Price three different openings with the same middle and ending. The notebook starts with a live estimate without a key. Approve one clip first, then reuse the shared footage across the three edits.

With [GenMagic connected to Claude](https://genmagic.co/claude?utm_source=github&utm_medium=plugin&utm_campaign=studio-cuts-claude), upload the skill ZIP or use the skill in this plugin. Try “Plan three 18-second pottery teasers. Change the opening, reuse the wheel and cup shots and show me the price before making any clips.”

## Only making ads?

[GenMagic Ads](ads) is a plugin of its own with 18 tools instead of the whole set. Give it a web address, a photo or two sentences, and your agent answers with a link to the whole ad: every scene, the voice and the full price, free to look at. Server: `https://genmagic.co/api/mcp/ads`. Claude Code: `claude plugin install genmagic-ads@genmagic-media`.

## Only making shorts?

[GenMagic Shorts](shorts) turns one idea, an article or a script into a finished vertical video: filmed scenes, a narrator, captions and music, 10 to 90 seconds. Once, or one every day on a schedule, with the price of a month said first. Server: `https://genmagic.co/api/mcp/shorts`. Claude Code: `claude plugin install genmagic-shorts@genmagic-media`. The same thing for your own code: [the Shorts API](https://genmagic.co/shorts-api?utm_source=github&utm_medium=plugin&utm_campaign=shorts).

## Only making pictures?

[GenMagic Images](images) makes the art for the project your agent is working on and saves it there: SVG icons and logos, product photos from your own photo, transparent cut-outs and share images. Your agent says the price first. Server: `https://genmagic.co/api/mcp/images`. Claude Code: `claude plugin install genmagic-images@genmagic-media`.

## Only making talking avatars and voiceovers?

[GenMagic Avatars](avatars) turns a portrait or presenter photo and a script into lip-synced talking avatar videos (HeyGen Avatar IV, HeyGen Avatar 6, HeyGen Video 1) plus studio voiceovers (GPT Audio, ElevenLabs, Gemini TTS), with live per-second pricing shown before anything is rendered. Server: `https://genmagic.co/api/mcp/avatars`. Claude Code: `claude plugin install genmagic-avatars@genmagic-media`. Setup and pricing: [genmagic.co/ai-avatar-mcp](https://genmagic.co/ai-avatar-mcp?utm_source=github&utm_medium=plugin&utm_campaign=avatars).

## Only making songs?

[GenMagic Music](music) sings a whole song from an idea or from your own lyrics, word for word, or plays an instrumental, for one price per song that your agent says first. A finished song, made here or your own, then becomes a music video of its full length: six pictures and the price are free to see before you pay. Server: `https://genmagic.co/api/mcp/music`. Claude Code: `claude plugin install genmagic-music@genmagic-media`. In OpenClaw: the skills in [clawhub](clawhub).

## Videos on a schedule

A daily short, product clips every Monday, new ad versions each week. You see the price of a month before anything is saved, every run has a ceiling, and a run that fires twice is paid once.

- **Your agent runs it** (Grok Bot, Cursor, Claude Code, Codex): connect `https://genmagic.co/api/mcp/connect` and ask for a routine. The tool `plan_routine` answers with the price of a month on your account and the text to save. [Work out yours first](https://genmagic.co/grok-bot?utm_source=github&utm_medium=plugin&utm_campaign=scheduled-videos), or read the [skill](skills/genmagic-scheduled-videos/SKILL.md).
- **GitHub runs it**: [one workflow and one file of Node](starters/scheduled-videos), with no packages and no server.

Generate **AI video** (Muse Video 2 [#1 LMArena, 1612 Elo], Wan 3.0, Seedance 2.6/2.5/2.0, Veo 3.1, HappyWan 45s, Runway Gen-4.5, Grok Imagine), **product & marketing images** (Nano Banana 2.1/Pro/3, GPT Image 2.6, FLUX 3.1, Seedream 5.5), **transparent background cutouts & editable SVG vectors** (Recraft), **voiceovers**, and **music** (Google Lyria 4 & 3) across **450+ live AI models** from one pay-as-you-go balance inside Claude.ai, Claude Desktop, Claude Code, Cursor, Codex, and Gemini CLI.

## Remote MCP Server

- **OAuth custom connector (Claude.ai, Claude Desktop, ChatGPT):** `https://genmagic.co/api/mcp/connect` (Streamable HTTP, OAuth 2.1 with PKCE, zero JSON config required). Setup guide: [genmagic.co/claude](https://genmagic.co/claude).
- **Gemini CLI & Google ADK guide:** [genmagic.co/gemini](https://genmagic.co/gemini) (`pip install google-adk-genmagic` / `npm install google-adk-genmagic`).
- **Bearer-key MCP endpoint (Claude Code, Cursor, VS Code, Windsurf, Gemini CLI):** `https://genmagic.co/api/mcp` with `Authorization: Bearer gm_live_<key>`. Get a key with **$0.50 free starter credit** at [genmagic.co/get-api-key](https://genmagic.co/get-api-key).
- **Live JSON model catalog (no auth required):** `GET https://genmagic.co/api/v1/models`

## Install

- **Google Antigravity:** `agy mcp add -H "X-GenMagic-Client: antigravity/1.0" genmagic https://genmagic.co/api/mcp/connect`, or the ready-made [Antigravity plugin](antigravity) with five skills. Steps for the app: [genmagic.co/mcp#antigravity](https://genmagic.co/mcp#antigravity).
- **Claude Code:** `claude plugin marketplace add https://github.com/founden-bot/genmagic-plugin.git`, then `claude plugin install genmagic@genmagic-media`.
- **Claude.ai / Claude Desktop:** [Add GenMagic to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=GenMagic&connectorUrl=https%3A%2F%2Fgenmagic.co%2Fapi%2Fmcp%2Fconnect) opens the form with the name and address filled in. Check them, choose **Add**, then **Connect**. By hand: **Customize > Connectors > + Add > Add custom connector** and paste `https://genmagic.co/api/mcp/connect`.
- **Codex:** `codex plugin marketplace add https://github.com/founden-bot/genmagic-plugin.git`, then install GenMagic from the plugin list.
- **Cursor / VS Code / Agent Skills:** `npx skills add https://genmagic.co/` or add `https://genmagic.co/api/mcp` as an HTTP MCP server.
- **Local stdio MCP (`genmagic-mcp@1.2.2`, Official MCP Registry `co.genmagic/genmagic-mcp` v1.2.3):** `uvx genmagic-mcp` (PyPI `1.2.2`) or `npx -y genmagic-mcp` (npm `1.2.2`) with `create_batch` / `get_batch` (1-12 items pay-as-you-go, up to 100 on any monthly plan), `estimate_only: true` dry-run pricing, and live `check_balance` returning signed 1-click `$100` to `$1,000` `commercial_packs`, `recommended_commercial_pack`, and `estimated_runs`.
- **External Media Workflows (same balance):** [Batch Video & Image API](https://genmagic.co/batch-video-api), [ComfyUI nodes](https://genmagic.co/comfyui) (`comfy node install genmagic`), [n8n verified node](https://genmagic.co/n8n) (`n8n-nodes-genmagic@0.2.0` with Batch resource), [Make.com app](https://genmagic.co/make), [Dify Marketplace plugin](https://genmagic.co/dify), [Zapier](https://genmagic.co/zapier), and [HighLevel](https://genmagic.co/highlevel).

## Launching what you just built?

The `product-launch-film` skill makes a launch video of a site or app that is already online, from its web address: the real screens, name, logo and words, and nothing generated. It is made and watched free on [genmagic.co/launch-video-maker](https://genmagic.co/launch-video-maker?utm_source=github&utm_medium=plugin-readme) without an account or a key; the files (1920x1080, 1080x1080, 1080x1920, four gallery pictures for Product Hunt, a poster and the logo) are $29 once.

## Pay-As-You-Go Pricing & Team/Agency Plans (No Subscription Required)

Every generation is billed per asset from one shared USD balance (**$5 minimum top-up**, **valid for 12 months**, **$0 charged on failed renders**, **$0.50 free verified starter credit**):

- **AI Video:** [Pay-as-you-go AI video](https://genmagic.co/pay-as-you-go-ai-video-generator) (Wan 3.0, Veo 3.1, Seedance 2.0 & 2.5, HappyWan, Grok Imagine, Runway) | [Per-second video API pricing](https://genmagic.co/video-api-pricing)
- **AI Images, Cutouts & SVGs:** [Pay-as-you-go AI images](https://genmagic.co/pay-as-you-go-ai-image-generator) | [E-commerce Product Photos](https://genmagic.co/product-photos) | [Recraft Background Removal API](https://genmagic.co/background-removal-api) ($0.015/cutout) | [Recraft Editable SVG API](https://genmagic.co/svg-api)
- **UGC Video Ads & E-commerce:** [AI UGC Video Ads](https://genmagic.co/ugc-ads) | [Shopify Product Photos & Clips](https://genmagic.co/shopify) | [2027 Pay-As-You-Go Creator, E-commerce & Agency Guide](https://genmagic.co/blog/pay-as-you-go-ai-video-ecommerce-ads-agencies-2027)
- **Audio & Music:** [Google Lyria 4 & 3 music](https://genmagic.co/pay-as-you-go/lyria) | [Pay-as-you-go AI voiceovers](https://genmagic.co/pay-as-you-go-ai-voice-generator)

| Plan | Monthly (+12% free credit) | Annual (2 months free, 12 months upfront) | Highlights |
| --- | --- | --- | --- |
| **Pro** | $18/mo ($20 credit) | $180/yr ($216 upfront credit) | +12% Auto Top-Up refills, VAT/tax-ID invoices |
| **Studio** | $49/mo ($55 credit) | **$490/yr ($588 upfront credit)** | Full annual pool upfront, zero monthly reset, up to 25 free team seats |
| **Team & Agency** | $149/mo ($167 credit) | **$1,490/yr ($1,788 upfront credit)** | Zero monthly reset, up to 25 free team seats, [White-Label API](https://genmagic.co/white-label-ai-video-api) |

- **Agencies & production studios:** [genmagic.co/agencies](https://genmagic.co/agencies)
- **Developer docs & OpenAI-compatible REST API:** [genmagic.co/developers](https://genmagic.co/developers)
- **Privacy:** prompts and reference images are sent to GenMagic to generate media ([genmagic.co/legal/privacy](https://genmagic.co/legal/privacy)). Support: `hello@genmagic.co`.

## Batch Video & Image API Starters & Live Cost Matrix (`starters/`)

Run **1 to 12 clips or images per batch pay-as-you-go** (or **up to 100 items per request** on Pro $18/mo, Studio $49/mo, or Team & Agency $149/mo) through one endpoint (`POST https://genmagic.co/api/v1/batches`) with `estimate_only: true` dry-run pricing, `max_total_cents` spend guards, Standard Webhooks callbacks, and **$0 charged on failed items**.

- **Runnable starters in this repo:** [starters/README.md](./starters/README.md)
  - [Next.js App Router + Vercel AI SDK (`genmagic-ai-provider@0.2.1`)](./starters/nextjs-vercel-ai-sdk/)
  - [Remotion Programmatic Video + Lyria 4 Soundtrack + Batch Clips](./starters/remotion-programmatic-video/)
  - [Python FastAPI E-commerce Catalog Batch Pipeline + Standard Webhooks (`genmagic@0.5.1`)](./starters/python-fastapi-ecommerce-batch/app.py)
  - [AI Agent Frameworks & MCP (`langchain`, `openai-agents`, `crewai`, `pydantic-ai`, `agno`, `mastra`, `llamaindex`, `claude-agent-sdk`, `google-adk`)](./starters/ai-agents-mcp-batch/README.md)
  - [Visual Automation & CMS (`n8n@0.2.0`, `Zapier v1.0.6`, `Make.com`, `Flowise`, `Directus`, `Sanity v1.1.0`, `ComfyUI`)](./starters/visual-automation-cms/README.md)
- **Live Dec 26, 2026 cost-per-generation generator (reads `GET /api/v1/models`, no API key needed):**
  - `node scripts/live-cost-matrix.mjs` or `python3 scripts/live-cost-matrix.py`
  - Sample live rates: `xai/grok-imagine-video` ($0.075/s, 5s = $0.375), `wan/wan-3.0-i2v-fast` ($0.08/s, 5s = $0.40), `google/veo-3.1-lite` ($0.09/s with audio, 4s = $0.36), `bytedance/seedance-2.6-fast` ($0.10/s with audio, 5s = $0.50), `kuaishou/kling-4.5-preview` ($0.20/s with audio, 5s = $1.00), `recraft/remove-background` ($0.015/cutout), `google/lyria-4` ($0.15/full song).
- **All 23 live Batch SDK, Agent & CMS packages (verified on npm & PyPI):**
  - **npm (15):** `genmagic@0.5.0`, `genmagic-mcp@1.2.2`, `n8n-nodes-genmagic@0.2.0`, `genmagic-ai-provider@0.2.1`, `genmagic-tanstack-ai@0.2.0`, `langchain-genmagic@1.1.0`, `openai-agents-genmagic@1.1.0`, `claude-agent-sdk-genmagic@1.1.0`, `mastra-genmagic@1.1.0`, `llamaindex-genmagic@1.1.0`, `google-adk-genmagic@1.1.0`, `flowise-genmagic@1.1.0`, `directus-extension-genmagic@1.1.0`, `sanity-plugin-genmagic@1.1.0`, `genmagic-pi@0.2.0`
  - **PyPI (8):** `genmagic@0.5.1`, `genmagic-mcp@1.2.2`, `langchain-genmagic@1.1.0`, `openai-agents-genmagic@1.1.0`, `crewai-genmagic@1.1.0`, `pydantic-ai-genmagic@1.1.0`, `agno-genmagic@1.1.0`, `google-adk-genmagic@1.1.0`
- **Docs & instant API key ($0.50 free verified credit):** [genmagic.co/batch-video-api](https://genmagic.co/batch-video-api?utm_source=github&utm_medium=genmagic-plugin) | [genmagic.co/video-api-pricing](https://genmagic.co/video-api-pricing?utm_source=github&utm_medium=genmagic-plugin) | [genmagic.co/get-api-key](https://genmagic.co/get-api-key?utm_source=github&utm_medium=genmagic-plugin)


## Grok, Grok Bot, Cursor & Perplexity Custom Connectors (v1.2.0)

GenMagic's remote Streamable HTTP MCP server works across non-ChatGPT AI assistants out of the box:

- **Grok / Grok Bot / Cursor (Streamable HTTP):** add `https://genmagic.co/api/mcp` (4 free no-key tools: `list_models`, `list_use_cases`, `estimate_agency_budget`, `make_launch_film`; pass `Authorization: Bearer gm_live_...` for generation and 100-item Batch API calls).
- **Perplexity Custom Connectors (OAuth 2.1 + PKCE):** connect `https://genmagic.co/api/mcp/connect` in **Connectors > Add custom connector** or via `perplexity computer connectors create genmagic --url https://genmagic.co/api/mcp/connect`.
- **Direct Switcher & Instant Checkout Pages ($5 PAYG, credit valid for 12 months, no monthly subscription):**
  - [Pay-as-you-go AI Video Generator](https://genmagic.co/pay-as-you-go-ai-video-generator?utm_source=github&utm_medium=plugin_readme) (Meta Muse Video 2 from $0.045/s, Wan 3.0 from $0.045/s, Veo 3.1 Lite from $0.075/s, Seedance 2.6 Flash from $0.099/s, Runway Gen-4.5 $0.18/s)
  - [Bulk AI Video Generator (1-100 items)](https://genmagic.co/bulk-ai-video-generator?utm_source=github&utm_medium=plugin_readme) & [Batch Video API](https://genmagic.co/batch-video-api?utm_source=github&utm_medium=plugin_readme)
  - Switchers: [GenMagic vs Kling](https://genmagic.co/vs/kling?utm_source=github&utm_medium=plugin_readme) | [GenMagic vs Runway API](https://genmagic.co/vs/runway-api?utm_source=github&utm_medium=plugin_readme) | [GenMagic vs HeyGen & Synthesia](https://genmagic.co/vs/heygen-synthesia?utm_source=github&utm_medium=plugin_readme) | [GenMagic vs Suno (Google Lyria 4/3 from $0.06/song)](https://genmagic.co/vs/suno?utm_source=github&utm_medium=plugin_readme)
  - [Pricing & Plans (PAYG from $5, Pro $18/mo, Studio $49/mo)](https://genmagic.co/pricing?utm_source=github&utm_medium=plugin_readme)

## Live Multi-Modal API Pricing & Machine-Readable Briefs (Video, Image, Voice & Music)

- **Video API pricing (per second):** https://genmagic.co/video-api-pricing
- **Image & SVG API pricing (per image):** https://genmagic.co/image-api-pricing
- **Voice / TTS API pricing (per minute & per 1k chars):** https://genmagic.co/voice-api-pricing
- **Perplexity Remote MCP & API guide:** https://genmagic.co/perplexity
- **Upfront dry-run cost quotes ($0):** `POST https://genmagic.co/api/v1/estimate`
- **Live 3-modality CC BY 4.0 briefs:** https://genmagic.co/media-api-brief.json | https://genmagic.co/media-api-brief.md

## Live Commercial Cost Estimator, Colab & StackBlitz Starters

- **[Interactive 43-Model Agency & API Cost Estimator](https://founden-bot.github.io/ai-video-agency-kit/)**: live per-second pricing synced from `/api/v1/models?category=video` (Meta Muse Video 2, Seedance 2.6 Flash & Edit, Kling 4.5, Veo 3.1, Wan 3.0, HappyWan) with copyable cURL/Python/TypeScript Batch API payloads.
- **[1-Click Google Colab Batch Pipeline](https://colab.research.google.com/github/founden-bot/ai-video-agency-kit/blob/main/notebooks/commercial_video_batch_pipeline.ipynb)** & **[StackBlitz Remotion Starter](https://stackblitz.com/github/founden-bot/ai-video-agency-kit/tree/main/remotion-commercial-ad-starter)**
- **Pay-per-result packs ($5 to $1,000, valid 12 months) & Studio ($49/mo, $490/yr) / Agency ($149/mo, $1,490/yr) plans**: [genmagic.co/pricing](https://genmagic.co/pricing?utm_source=github-plugin&utm_medium=readme&utm_campaign=commercial-dec30)

## Tools

Full source code for the npm (`npx -y genmagic-mcp`) and PyPI (`uvx genmagic-mcp`) stdio bridges lives in [`mcp/`](mcp/).

| Tool | What it does |
| --- | --- |
| `create_video`, `get_video` | Text to video or image to video: opening frame, end frame, reference images, length, resolution, sound. Charged only when the clip is finished |
| `edit_video` | Change one thing in a finished clip and keep the rest, or upscale up to 3x |
| `join_videos` | Assemble finished clips in order; reuse shared footage across different cuts at $0 extra charge |
| `create_batch`, `get_batch` | Many clips or pictures in one call (`estimate_only` quotes exact price first and starts nothing) |
| `generate_image` | Make or edit an image, or an editable SVG |
| `remove_background` | Transparent cutout of any photo |
| `generate_speech`, `generate_music` | Voice-over, or a whole song with vocals (Lyria 4) |
| `generate_text` | Text from Claude, GPT, Gemini, DeepSeek, Llama, and Qwen models |
| `list_models` | Every model with its live price (no key needed) |
| `check_balance` | Current prepaid balance, signed 1-click `$100` to `$1,000` `commercial_packs`, spend-matched `recommended_commercial_pack`, `estimated_runs`, Auto Top-Up link (up to `$500` refills with monthly caps), and 25 free team seats on one VAT/tax-ID invoice |

### Live Assistant Hubs & Machine-Readable Pricing
- [Claude & Claude Code](https://genmagic.co/claude) | [Gemini CLI & ADK](https://genmagic.co/gemini) | [Meta AI & Muse 2](https://genmagic.co/meta-ai) | [Perplexity MCP](https://genmagic.co/perplexity) | [Grok & xAI SDK](https://genmagic.co/grok) | [OpenCode](https://genmagic.co/opencode)
- Live CC BY 4.0 pricing brief (<10 KB): [`/media-api-brief.json`](https://genmagic.co/media-api-brief.json) | [`/media-api-brief.md`](https://genmagic.co/media-api-brief.md)

## Unreal Engine 5 Plugin (`plugins/unreal-engine-5/`)

Generate seamless 2K PBR textures, concept art, NPC dialogue voiceovers, Lyria 4 soundtrack loops, and Sequencer cutscene previs clips straight into `/Game/GenMagic/` inside Unreal Engine 5.3-5.6 (pure Python 3 stdlib, zero C++ build, MIT licensed):

- **$0 dry-run sprint manifest quoting & hard USD budget caps:** `python3 plugins/unreal-engine-5/Content/Python/genmagic_unreal.py estimate plugins/unreal-engine-5/examples/game-art-sprint-manifest.json --max-usd 5.00`
- **Direct UE5 plugin zip & live studio pricing:** [genmagic.co/unreal](https://genmagic.co/unreal?utm_source=github&utm_medium=repo&utm_campaign=genmagic-unreal)
- **Full source & tests:** [`plugins/unreal-engine-5/`](./plugins/unreal-engine-5/)
