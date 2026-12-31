# GenMagic Avatars

Generate AI talking avatars, spokesperson presenters, studio voiceovers, and multi-script presenter batches directly inside Cursor, Grok Bot, Claude, ChatGPT, VS Code, or Codex, paid per result with no monthly subscription.

- **Remote MCP URL:** `https://genmagic.co/api/mcp/avatars` (Streamable HTTP, OAuth 2.1 + PKCE sign-in on first tool call)
- **Official MCP Registry:** `co.genmagic/avatars`
- **Live Pricing & 1-Click Setup:** [genmagic.co/ai-avatar-mcp](https://genmagic.co/ai-avatar-mcp)

## Models & Workflows

- **HeyGen Avatar 6 Turbo (`heygen/heygen-avatar-6-turbo`)** & **HeyGen Avatar IV (`heygen/avatar-iv`)**: realistic talking-head presenter clips from any portrait photo.
- **HeyGen Video (`heygen/heygen-video-1`)**: fast, budget-friendly presenter video clips up to 30 seconds.
- **Studio Voiceovers (`generate_speech`)**: verbatim voice tracks and multilingual narration.
- **Batch & Stitch (`create_batch`, `join_videos`)**: quote up to 12 clips on pay-as-you-go (or 100 on plans) with `estimate_only: true` before rendering, then stitch clips with audio for free.
- **Own Presenter Photo (`add_pictures`, `list_cast`)**: upload your own spokesperson photo privately or reuse saved Studio cast members.

## Install

- **Cursor / Grok Bot:** Install **GenMagic Avatars** from the marketplace or add `https://genmagic.co/api/mcp/avatars` to `.cursor/mcp.json`.
- **Claude:** Add `https://genmagic.co/api/mcp/avatars` as a custom connector.
- **Claude Code:** `claude mcp add --transport http genmagic-avatars https://genmagic.co/api/mcp/avatars`

## License

MIT
