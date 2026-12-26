# Creative Automation & CMS Batch Integrations

Use GenMagic's Batch Video & Image API (`POST /api/v1/batches`, up to 12 items per batch on pay-as-you-go or 100 items on any monthly plan) directly inside your visual automation or CMS stack on one shared `GENMAGIC_API_KEY`:

| Platform / CMS | Live Package / Version | Batch Support & Entry Point |
| --- | --- | --- |
| **n8n** (verified community node) | `n8n-nodes-genmagic@0.2.0` (npm, SLSA provenance) | Built-in **Batch** resource (`Create` with `Estimate Only`, `Get`, `Get Many`, `Cancel`) + [importable Batch Product Reels workflow](https://github.com/founden-bot/genmagic-n8n-video-workflows/blob/main/workflows/07-batch-ecommerce-product-reels-wan3.json) |
| **Zapier** | GenMagic Zapier app `v1.0.6` | 1-step **Generate Video** + **Create Batch** & **Get Batch** actions ([setup guide](https://genmagic.co/zapier?utm_source=github&utm_medium=starter-kit)) |
| **Make.com** | GenMagic public app | Batch Video & Image API via `makeApiCall` blueprints ([Make blueprints repo](https://github.com/founden-bot/genmagic-make-video-blueprints)) |
| **ComfyUI** | `comfyui-genmagic@1.2.1` | 6 hosted nodes + Batch client ([ComfyUI workflows repo](https://github.com/founden-bot/genmagic-comfyui-video-workflows)) |
| **Flowise** | `flowise-genmagic@1.1.0` (npm) | Agent & flow tools with Batch Video & Image API (`npm install flowise-genmagic`) |
| **Directus CMS** | `directus-extension-genmagic@1.1.0` (npm) | Directus Flow operation with Batch Video & Image API (`npm install directus-extension-genmagic`) |
| **Sanity Studio** | `sanity-plugin-genmagic@1.1.0` (npm) | Studio asset source + `createGenMagicClient` Batch API & `removeBackground` (`npm install sanity-plugin-genmagic`) |
| **Pi Coding Agent** | `genmagic-pi@0.2.0` (npm) | Pi package with Batch Video & Image tools (`npm install genmagic-pi`) |

Get your API key ($0.50 free verified starter credit, top-ups from $5, $0 billed on failed renders) at [genmagic.co/get-api-key](https://genmagic.co/get-api-key?utm_source=github&utm_medium=starter-kit).
