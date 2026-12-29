# GenMagic Batch Video & Image API Starters + Live Cost Benchmarks

## Try three versions of one short film

[Open a notebook](https://colab.research.google.com/github/founden-bot/genmagic-plugin/blob/main/starters/studio-cuts/studio-cuts.ipynb) · [Use Python](studio-cuts) · [Download the Claude skill](https://github.com/founden-bot/genmagic-plugin/releases/download/v2026.12.29-studio-cuts/genmagic-video-cuts.zip) · [Read the skill](../skills/genmagic-video-cuts/SKILL.md)

Price three different openings with the same middle and ending. The notebook starts with a live estimate without a key. Approve one clip first, then reuse the shared footage across the three edits.

With [GenMagic connected to Claude](https://genmagic.co/claude?utm_source=github&utm_medium=plugin&utm_campaign=studio-cuts-claude), upload the skill ZIP or use the skill in this plugin. Try “Plan three 18-second pottery teasers. Change the opening, reuse the wheel and cup shots and show me the price before making any clips.”

## One ad, a version for every presenter or product

[Open the starter](ad-versions): give the link to an ad you already have and a list of pictures. Each picture becomes its own version, with the same shots, room and movement. The price comes first, without a key.

## Videos on a schedule with GitHub Actions

[Open the starter](scheduled-videos): new clips every morning from a list of prompts, with the price of a month first, a ceiling on every run, and no server.

Production starter templates, runnable live cost-per-generation scripts, and setup guides across all **20+ live GenMagic Batch Video & Image API packages** (`genmagic@0.6.0` (npm) / `0.7.0` (PyPI), `genmagic-mcp@1.1.0`, `n8n-nodes-genmagic@0.3.0`, `genmagic-ai-provider@0.3.0`, `langchain-genmagic@1.2.0`, `crewai-genmagic@1.2.0`, `openai-agents-genmagic@1.2.0`, `claude-agent-sdk-genmagic@1.2.0`, `pydantic-ai-genmagic@1.1.0`, `google-adk-genmagic@1.2.0`, `mastra-genmagic@1.1.0`, `llamaindex-genmagic@1.1.0`, `agno-genmagic@1.1.0`, `genmagic-tanstack-ai@0.2.0`, `flowise-genmagic@1.1.0`, `directus-extension-genmagic@1.1.0`, `sanity-plugin-genmagic@1.1.0`, `genmagic-pi@0.2.0`, `comfyui-genmagic@1.2.1`, Zapier `1.0.6`, and Make.com).

One API key (`GENMAGIC_API_KEY`) and one balance cover **479 live models** (37 video, 70 image/vector/cutout, music, speech, text):
- **Dry-run cost quote before spending $0.01:** `estimate_only: true` returns exact `estimated_total_cents`, `balance_cents`, and `covered`.
- **Hard server-side spend cap:** pass `max_total_cents` and GenMagic refuses the batch before starting any clip if the quote exceeds your budget.
- **Zero polling loops required:** pass `webhook_url` to receive one signed Standard Webhook when all clips settle, or poll `GET /api/v1/batches/{id}`.
- **Zero charge on failed renders:** failed items retry once automatically and cost `$0` if they still fail.
- **Scale from 12 to 100 items per batch:** 1 to 12 items per batch on pay-as-you-go (top-ups from `$5` are valid for 12 months), or **up to 100 items per batch** on any monthly plan (`Pro $18/mo -> $20 credit`, `Studio $49/mo -> $55 credit`, `Team & Agency $149/mo -> $167 credit`, or Annual with 2 months free).

> Get an instant API key with **$0.50 free verified starter credit** (no card required): [genmagic.co/get-api-key](https://genmagic.co/get-api-key?utm_source=github&utm_medium=starter-kit&utm_campaign=batch-video-starters)

---

## Live Cost-Per-Generation Comparison (Verified 2026-12-26)

Run the included zero-dependency benchmark script yourself with **no API key**:

```bash
node scripts/live-cost-matrix.mjs
# or Python 3:
python3 scripts/live-cost-matrix.py --seconds 5 --clips 100
```

### Video Generation (Audio Included, 5s-6s Clips, 100-Clip Batch)

| Video Model | Res | Len | $/sec | $/clip | 100-Clip Batch | Pro ($18 -> $20 credit) | Studio ($49 -> $55 credit) |
| --- | --- | --: | --: | --: | --: | --: | --: |
| `bytedance/seedance-2.0-mini` | 480p | 5s | $0.0285 | $0.14 | $14.25 | ~140 clips | ~385 clips |
| `meta/muse-video-2` | 720p | 5s | $0.0450 | $0.23 | $22.50 | ~88 clips | ~244 clips |
| `alibaba/wan-3.0` | 480p | 5s | $0.0450 | $0.23 | $22.50 | ~88 clips | ~244 clips |
| `alibaba/wan-3.0` | 720p | 5s | $0.0900 | $0.45 | $45.00 | ~44 clips | ~122 clips |
| `google/veo-3.1-lite` | 720p | 6s | $0.0750 | $0.45 | $45.00 | ~44 clips | ~122 clips |
| `kwaivgi/kling-v4.5-preview` | 480p | 5s | $0.0672 | $0.34 | $33.60 | ~59 clips | ~163 clips |
| `bytedance/seedance-2.6-flash` | 720p | 5s | $0.0990 | $0.49 | $49.48 | ~40 clips | ~111 clips |
| `google/veo-3.1-lite` | 1080p | 6s | $0.1200 | $0.72 | $72.00 | ~27 clips | ~76 clips |
| `alibaba/wan-3.0` | 1080p | 5s | $0.1800 | $0.90 | $90.00 | ~22 clips | ~61 clips |
| `bytedance/seedance-2.6-flash` | 1080p | 5s | $0.1989 | $0.99 | $99.45 | ~20 clips | ~55 clips |
| `bytedance/seedance-2.6` | 720p | 5s | $0.2463 | $1.23 | $123.15 | ~16 clips | ~44 clips |
| `kwaivgi/kling-v4.5-preview` | 1080p | 5s | $0.2686 | $1.34 | $134.33 | ~14 clips | ~40 clips |
| `google/veo-3.1-fast` | 1080p | 6s | $0.1800 | $1.08 | $108.00 | ~18 clips | ~50 clips |

### Image, Editable SVG, Cutout & Music Generation

| Model | Type | $/asset | 100-Item Batch | Pro ($18 -> $20 credit) |
| --- | --- | --: | --: | --: |
| `recraft/recraft-v4.1-flash` | Fast image | $0.0105 | $1.05 | ~1,904 images |
| `black-forest-labs/flux-3-image-klein` | Fast image | $0.0135 | $1.35 | ~1,481 images |
| `meta/muse-image-2` | Draft image | $0.0150 | $1.50 | ~1,333 images |
| `recraft/remove-background` | Transparent WebP cutout | $0.0150 | $1.50 | ~1,333 cutouts |
| `black-forest-labs/flux-3-1-image` | High-detail image | $0.0338 | $3.38 | ~592 images |
| `google/gemini-nano-banana-3` | Photorealistic product photo | $0.0580 | $5.80 | ~344 images |
| `openai/gpt-image-2.6-sunburst` | Ad typography & editing | $0.0592 | $5.92 | ~337 images |
| `recraft/recraft-v4.1-vector` | Editable SVG vector | $0.1200 | $12.00 | ~166 SVGs |
| `google/lyria-4` | Full vocal song (MP3) | $0.1500 | $15.00 | ~133 songs |

Live catalog JSON (no auth): `GET https://genmagic.co/api/v1/models` · Full tables: [video-api-pricing](https://genmagic.co/video-api-pricing?utm_source=github&utm_medium=starter-kit) · [image-api-pricing](https://genmagic.co/image-api-pricing?utm_source=github&utm_medium=starter-kit).

---

## Starter Templates Included

| Starter Folder | Best For | Stack |
| --- | --- | --- |
| [`starters/nextjs-vercel-ai-sdk/`](starters/nextjs-vercel-ai-sdk/) | Indie AI-app builders | Next.js App Router + `genmagic-ai-provider@0.3.0` + `genmagic@0.5.0` |
| [`starters/remotion-programmatic-video/`](starters/remotion-programmatic-video/) | Programmatic video engineers | Remotion `<OffthreadVideo>` + `genmagic@0.5.0` Batch B-roll + Lyria 4 |
| [`starters/python-fastapi-ecommerce-batch/`](starters/python-fastapi-ecommerce-batch/) | SaaS & e-commerce backend teams | FastAPI + `genmagic>=0.5.1` dry-run quote & 100-SKU batch webhook API |
| [`starters/ai-agents-mcp-batch/`](starters/ai-agents-mcp-batch/) | AI-agent & MCP engineers | `genmagic-mcp@1.1.0` (`co.genmagic/genmagic-mcp`), LangChain, CrewAI, OpenAI Agents, Claude Agent SDK, Google ADK, Pydantic AI, Mastra, LlamaIndex, Agno, TanStack AI, Pi |
| [`starters/visual-automation-cms/`](starters/visual-automation-cms/) | Creative-automation ops & CMS teams | `n8n-nodes-genmagic@0.3.0`, Zapier `1.0.6`, Make.com, ComfyUI `1.2.1`, Flowise `1.1.0`, Directus `1.1.0`, Sanity `1.1.0` |

## Billing, Plans & Unit Economics

- **Free starter credit:** `$0.50` once your email is verified (no card required).
- **Pay-as-you-go top-ups:** `$5` to `$1,000` one-time credit packs, valid for 12 months, with automatic VAT/tax-ID PDF invoices ([pricing](https://genmagic.co/pricing?utm_source=github&utm_medium=starter-kit)).
- **Monthly & Annual API Plans (+12% bonus credit + 100-item Batch unlock + up to 25 free team seats):**
  - **Pro:** `$18/mo` (`$20` credit) or `$180/yr` (`$216` upfront credit for 12 months)
  - **Studio:** `$49/mo` (`$55` credit) or `$490/yr` (`$588` upfront credit for 12 months)
  - **Team & Agency:** `$149/mo` (`$167` credit) or `$1,490/yr` (`$1,788` upfront credit for 12 months)

## Resources

- [Batch Video & Image API Reference](https://genmagic.co/batch-video-api?utm_source=github&utm_medium=starter-kit)
- [Zero-Code Bulk AI Video Generator](https://genmagic.co/bulk-ai-video-generator?utm_source=github&utm_medium=starter-kit)
- [Zero-Signup Commercial Showcase Templates](https://genmagic.co/commercial-templates?utm_source=github&utm_medium=starter-kit)
- [OpenAPI 3.1 Spec](https://genmagic.co/openapi.json) · [llms.txt](https://genmagic.co/llms.txt)

## License

MIT

## OpenAI SDK Multimodal Batch Starter

- [`openai-sdk-multimodal-batch/`](./openai-sdk-multimodal-batch/): Drop-in official `openai` Python & TypeScript SDK + `POST /api/v1/batches` commercial ad/product pipeline with `$0` dry-run quote (`estimate_only`), hard budget cap (`max_total_cents`), `Idempotency-Key`, and `webhook_url`.
