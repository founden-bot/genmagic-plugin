# genmagic-mcp: video and image generation MCP server, pay per use

<!-- mcp-name: co.genmagic/genmagic-mcp -->

Ask Claude Code, Claude Desktop, Cursor, Windsurf, Cline, Codex or any other MCP client for a video, a picture, a song or a voice-over, and get the finished file back. This is the official MCP server of [GenMagic](https://genmagic.co/mcp?utm_source=npm&utm_medium=package&utm_campaign=genmagic-mcp): 42 video models and 68 image models (Seedance 2.6, Veo 3.1, Kling 4.5, Muse Video 2, Wan 3.0, Nano Banana Pro, GPT Image 2.6, FLUX 3.1) on **one API key and one prepaid balance, with no subscription**.

## What it costs

You pay for each result. The price is known before anything is made, and a render that fails costs nothing.

| What you ask for | Model | Price | Per second |
| --- | --- | --- | --- |
| 5-second clip, 480p, with sound | Seedance 2.0 Mini (`bytedance/seedance-2.0-mini`) | $0.14 | $0.029 |
| 5-second clip, 720p, with sound | Muse Video 2 (`meta/muse-video-2`) | $0.23 | $0.045 |
| 5-second clip, 480p, with sound | Wan 3.0 (`alibaba/wan-3.0`) | $0.23 | $0.045 |
| 4-second clip, 720p, with sound | Veo 3.1 Lite (`google/veo-3.1-lite`) | $0.30 | $0.075 |
| 5-second clip, 480p, with sound | Kling 4.5 Preview (`kwaivgi/kling-v4.5-preview`) | $0.34 | $0.067 |
| 5-second clip, 720p, with sound | Seedance 2.6 Flash (`bytedance/seedance-2.6-flash`) | $0.49 | $0.099 |
| 5-second clip, 720p, with sound | Seedance 2.6 (`bytedance/seedance-2.6`) | $1.23 | $0.246 |
| Image | Muse Image 2 (`meta/muse-image-2`) | $0.015 | - |
| Image | FLUX 3.1 Image (`black-forest-labs/flux-3-1-image`) | $0.034 | - |
| Image | Nano Banana 3 (`google/gemini-nano-banana-3`) | $0.058 | - |
| Image | GPT Image 2.6 Sunburst (`openai/gpt-image-2.6-sunburst`) | $0.059 | - |
| Image | Nano Banana Pro (`google/gemini-3-pro-image`) | $0.23 | - |
| Background removed from a photo | Remove Background (`recraft/remove-background`) | $0.015 | - |
| Whole song with vocals | Lyria 4 (`google/lyria-4`) | $0.15 | - |

Prices read from the live catalog on 2026-12-29. Today's: ask for `list_models`, or see [video prices per second](https://genmagic.co/video-api-pricing?utm_source=npm&utm_medium=package&utm_campaign=genmagic-mcp).

A new account starts with $0.50 of free credit, no card needed. After that, top up from $5: topped-up credit is valid for 12 months.

## Set up

1. Create a key at [genmagic.co/get-api-key](https://genmagic.co/get-api-key?utm_source=npm&utm_medium=package&utm_campaign=genmagic-mcp).
2. Add the server to your client.

**Claude Code**

```bash
claude mcp add genmagic -e GENMAGIC_API_KEY=gm_live_YOUR_KEY -- npx -y genmagic-mcp
```

**Claude Desktop, Cursor, Windsurf, Cline**

```json
{
  "mcpServers": {
    "genmagic": {
      "command": "npx",
      "args": ["-y", "genmagic-mcp"],
      "env": { "GENMAGIC_API_KEY": "gm_live_YOUR_KEY" }
    }
  }
}
```

**Nothing to install (Hosted Streamable HTTP & OAuth 2.1):**

- **1-click Claude Web & Desktop:** [Add GenMagic to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=GenMagic&connectorUrl=https%3A%2F%2Fgenmagic.co%2Fapi%2Fmcp%2Fconnect) (OAuth 2.1, no key to copy).
- **LM Studio, TypingMind, VS Code, Cursor & Grok Build:** 1-click install links and direct HTTP plugin JSONs at [genmagic.co/mcp](https://genmagic.co/mcp?utm_source=npm&utm_medium=package&utm_campaign=genmagic-mcp) and [genmagic.co/typingmind](https://genmagic.co/typingmind?utm_source=npm&utm_medium=package&utm_campaign=genmagic-mcp).
- **Hosted endpoint:** `https://genmagic.co/api/mcp` (keyed `Authorization: Bearer gm_live_YOUR_KEY`) or `https://genmagic.co/api/mcp/connect` (OAuth sign-in).
- **Focused single-job servers (Official MCP Registry):**
  - Ads & product videos: `https://genmagic.co/api/mcp/ads` (`co.genmagic/ads`)
  - Finished vertical shorts: `https://genmagic.co/api/mcp/shorts` (`co.genmagic/shorts`)
  - Full vocal songs & music videos: `https://genmagic.co/api/mcp/music` (`co.genmagic/music`)
  - Images, SVGs & cutouts: `https://genmagic.co/api/mcp/images` (`co.genmagic/images`)

## Try asking

- "Animate every photo in this folder as a 5-second vertical clip. Tell me the price first."
- "Make a 9:16 product video of this image on Seedance 2.6, with sound."
- "Which video model is cheapest per second at 1080p right now?"
- "Remove the background from these three pictures."

## Tools

| Tool | What it does |
| --- | --- |
| `create_video`, `get_video` | Text to video or image to video: opening frame, end frame, reference images, length, resolution, sound. Charged only when the clip is finished |
| `edit_video` | Change one thing in a finished clip and keep the rest: an object, the weather, the light, a spoken line. Or get the clip back up to 3 times larger |
| `join_videos` | Assemble finished clips in the order you choose. Reuse shared footage across different cuts at no extra charge |
| `create_batch`, `get_batch` | Many clips or pictures in one call: a clip of every product photo, versions of an ad, every shot of a script. `estimate_only` says the price first and starts nothing |
| `generate_image` | Make or edit an image, or an editable SVG |
| `remove_background` | A transparent cutout of any photo |
| `generate_speech`, `generate_music` | Voice-over, or a whole song with vocals |
| `generate_text` | Text from Claude, GPT, Gemini, DeepSeek, Llama and Qwen models |
| `list_models` | Every model with its live price. No key needed |
| `check_balance` | What is left on your balance |

## Questions

**Can Claude Code generate videos and images?** Not by itself. With this server connected it can: Claude picks a model, sends the prompt and gives you the link to the file.

**Do I need an account with Google, ByteDance, Kling or OpenAI?** No. One GenMagic key runs all of these models.

**Can it make many videos at once?** Yes, with `create_batch`: up to 12 in one batch, or 100 on a monthly plan. If the balance runs out, the rest wait and go on by themselves after a top-up.

**Can I use it from code instead?** Yes: `npm install genmagic`, or the REST API. See the [developer docs](https://genmagic.co/developers?utm_source=npm&utm_medium=package&utm_campaign=genmagic-mcp) and the [batch API](https://genmagic.co/batch-video-api?utm_source=npm&utm_medium=package&utm_campaign=genmagic-mcp).

## License

MIT

## Commercial Packs, Auto Top-Up & Team Sharing (v1.2.2 / Official MCP Registry v1.2.3)

- **`check_balance` commercial pack sizing**: returns signed 1-click `$100`, `$250`, `$500`, and `$1,000` `commercial_packs` (valid 12 months, instant Stripe VAT/tax-ID invoices), a spend-matched `recommended_commercial_pack`, and `estimated_runs` based on recent usage.
- **Auto Top-Up with monthly caps**: set low-balance automatic refills from `$5` up to `$500` with a hard monthly spending limit at [genmagic.co/app?topup=auto](https://genmagic.co/app?topup=auto&utm_source=github-plugin&utm_medium=mcp-readme&utm_campaign=commercial-dec30).
- **Up to 25 free team seats on one balance**: invite engineers, editors, and producers so everyone shares one commercial credit pool with individual API keys and one VAT invoice at [genmagic.co/app/settings#team](https://genmagic.co/app/settings#team).
- **Install latest**: `npx -y genmagic-mcp@1.2.2` (npm) or `uvx genmagic-mcp==1.2.2` (PyPI).
