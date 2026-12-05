# GenMagic for Cursor and Claude Code

Gives your coding agent images, video clips, speech and music from 450+ live AI models (Veo 3.1, Seedance 2.0 & 2.5, Wan 3.0, Grok Imagine, Runway, Nano Banana 2.1,
GPT Image, FLUX, Seedream and more) through GenMagic's remote MCP server, plus a skill that tells the agent when and
how to use them.

- MCP server: `https://genmagic.co/api/mcp/connect` (Streamable HTTP). You sign in with your GenMagic account (OAuth 2.1
  with PKCE) the first time a tool runs; the sign-in creates a key named after your editor that you can revoke on your
  GenMagic account page.
- Pricing: GenMagic is pay as you go with no monthly subscription. Each model's price is listed by the `list_models` tool and at
  https://genmagic.co/models; new verified accounts get a free starter balance, and non-expiring credit packs start at $5
  (with team/agency packs and VAT invoices at https://genmagic.co/pricing#top-ups). Get a key anytime at https://genmagic.co/get-api-key.
  The plugin itself is free.
- Data: prompts (and any image you pass for an edit) go to GenMagic to make the media. See
  https://genmagic.co/legal/privacy.

Support: hello@genmagic.co

## Install

- Cursor: add GenMagic from the Cursor Marketplace, or add this repository as a plugin.
- Codex: `codex plugin marketplace add https://github.com/founden-bot/genmagic-plugin.git`, then install GenMagic from the plugin list.
- Factory Droid: `droid plugin marketplace add https://github.com/founden-bot/genmagic-plugin.git`.
- Claude Code: `claude plugin marketplace add https://github.com/founden-bot/genmagic-plugin.git`, then `claude plugin install genmagic@genmagic-media`.
