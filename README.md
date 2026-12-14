# GenMagic for Cursor and Claude Code

Gives your coding agent images, video clips, speech and music from 450+ live AI models (Veo 3.1, Seedance 2.0 & 2.5, Wan 3.0, Grok Imagine, Runway, Nano Banana 2.1,
GPT Image, FLUX, Seedream and more) through GenMagic's remote MCP server, plus a skill that tells the agent when and
how to use them.

- MCP server: `https://genmagic.co/api/mcp/connect` (Streamable HTTP). You sign in with your GenMagic account (OAuth 2.1
  with PKCE) the first time a tool runs; the sign-in creates a key named after your editor that you can revoke on your
  GenMagic account page.
- Pricing (live Dec 2026, no monthly subscription): pay per call from one non-expiring balance ($5+ top-ups, $0.50 free verified starter credit, $0 charged on failed renders): [video from $0.037/clip](https://genmagic.co/pay-as-you-go-ai-video-generator) (Veo 3.1, Seedance 2.0 & 2.5, Wan 3.0, HappyWan, Runway Gen-4.5, Grok Imagine), [images from $0.01/image](https://genmagic.co/pay-as-you-go-ai-image-generator) (Nano Banana 2.1/Pro, GPT Image, FLUX 3, Seedream 5), [Google Lyria 3 music from $0.12/full song and $0.06/30s clip](https://genmagic.co/pay-as-you-go/lyria), [speech from $0.0058/min](https://genmagic.co/pay-as-you-go-ai-voice-generator), and [unified OpenAI-compatible API](https://genmagic.co/pay-as-you-go-ai-api). Full live JSON price feed: `GET https://genmagic.co/api/v1/models`. Get a key anytime at https://genmagic.co/get-api-key. The plugin itself is free.
- Data: prompts (and any image you pass for an edit) go to GenMagic to make the media. See
  https://genmagic.co/legal/privacy.

Support: hello@genmagic.co

## Install

- Cursor: add GenMagic from the Cursor Marketplace, or add this repository as a plugin.
- Codex: `codex plugin marketplace add https://github.com/founden-bot/genmagic-plugin.git`, then install GenMagic from the plugin list.
- Factory Droid: `droid plugin marketplace add https://github.com/founden-bot/genmagic-plugin.git`.
- Claude Code: `claude plugin marketplace add https://github.com/founden-bot/genmagic-plugin.git`, then `claude plugin install genmagic@genmagic-media`.
