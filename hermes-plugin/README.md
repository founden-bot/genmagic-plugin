# GenMagic for Hermes Agent

Generate AI video, images, editable SVGs, transparent cutouts, speech, music, and multi-asset media batches across 470+ models (Veo 3.1, Kling, Wan, Nano Banana, GPT Image, FLUX, Recraft, Lyria) from one hosted MCP server and one balance.

One Streamable HTTP MCP connection and one skill. The skill applies only when you name GenMagic or have made it your media service; it does not take over general image, video or audio requests. No Python dependencies, no local server, no background daemon, and no self-updater.

## Install

```bash
hermes plugins install founden-bot/genmagic-plugin/hermes-plugin
```

Set your API key in the active profile's `.env` ([get a key](https://genmagic.co/get-api-key?utm_source=hermes&utm_medium=readme)):

```bash
GENMAGIC_API_KEY=gm_live_...
```

Start a new session. Without `GENMAGIC_API_KEY`, Hermes does not start the `genmagic` MCP server and the plugin adds no tools.

## Examples

- "List the current video models on GenMagic with their per-clip prices."
- "With GenMagic, estimate the cost of 10 vertical 5-second product videos before running them."
- "Use GenMagic to make a 16:9 product hero image with Nano Banana and remove the background."
- "Start a GenMagic batch of 6 product video clips from these image URLs and poll until ready."

## Tools

| Hermes tool | Purpose | Billing |
| --- | --- | --- |
| `mcp__genmagic__list_models` | List live models by category with exact per-output prices | Free |
| `mcp__genmagic__estimate_prompt_credits` | Estimate credit cost before generating | Free |
| `mcp__genmagic__check_balance` | Read current USD credit balance and plan status | Free |
| `mcp__genmagic__generate_image` | Generate an image, editable SVG vector, or transparent PNG | Pay-per-output |
| `mcp__genmagic__remove_background` | Cut out the subject from any public image URL | Pay-per-output |
| `mcp__genmagic__create_video` | Start an async video render (text-to-video or image-to-video) | Pay-per-output |
| `mcp__genmagic__get_video` | Poll status and retrieve finished video URL | Free |
| `mcp__genmagic__create_batch` | Run up to 100 items in one batch on any $5+ PAYG balance or monthly plan | Pay-per-output |
| `mcp__genmagic__get_batch` | Poll batch progress and finished asset URLs | Free |
| `mcp__genmagic__generate_speech` | Generate spoken audio / voiceover | Pay-per-output |
| `mcp__genmagic__generate_music` | Generate an original music track | Pay-per-output |
| `mcp__genmagic__generate_text` | Generate copy, code, or structured text | Pay-per-output |

Pay-as-you-go credit top-ups start at $5 and are valid for 12 months, or use a monthly/annual plan ([pricing](https://genmagic.co/pricing?utm_source=hermes&utm_medium=readme)).

## Disclosure

- Requests are sent to GenMagic's hosted MCP server at `https://genmagic.co/api/mcp` with prompts, model options, and any reference image URLs the agent supplies. [Privacy policy](https://genmagic.co/legal/privacy).
- Authenticated requests send `Authorization: Bearer $GENMAGIC_API_KEY`, `X-GenMagic-Client: hermes-plugin/1.0.0`, and `User-Agent: genmagic-hermes-plugin/1.0.0`. The key is supplied by Hermes from the active profile; the plugin reads no local files.
- Generation calls (`generate_image`, `create_video`, `create_batch`, `generate_speech`, `generate_music`, `remove_background`, `generate_text`) spend USD credit from your GenMagic balance. Read-only calls (`list_models`, `check_balance`, `get_video`, `get_batch`, `estimate_prompt_credits`) are free.
- Remote MCP tools are served by `https://genmagic.co/api/mcp` at runtime and are not covered by the pinned repository SHA.
- No shell execution, no local file reads, no telemetry, and no self-updating code.

## Disable

```bash
hermes plugins disable genmagic
```

or remove `GENMAGIC_API_KEY` from the active profile.

## License

MIT. Maintained by [GenMagic](https://genmagic.co). Questions: hello@genmagic.co.
