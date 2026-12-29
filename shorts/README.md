# GenMagic Shorts

Say an idea or paste a script, and your agent brings back one finished short: filmed scenes, a narrator, captions and music, 10 to 90 seconds, ready for TikTok, Reels and YouTube Shorts.

- **From an idea.** The words are written for you, in the language you ask for. You also get the title and the script.
- **From your script.** Every word is read as you wrote it.
- **Every day.** Your agent says what a month costs on your account, then saves a routine that makes a new one on every run and never spends above the price you agreed to.
- **Your people and products.** Add up to four pictures, and the same face or product is in the scenes.
- **Heard first.** No account yet? Your agent answers with a link on which you read the scenes and hear the narrator before you pay anything.

## Try

- "Make a 30 second short about how the Romans kept food cold in summer."
- "Here is my script. Make it a vertical video with a calm narrator."
- "Every day at 9:00, make one short with a strange fact about the sea. Tell me what a month costs first."
- "Turn our last release notes into three shorts."

## Connect

Server: `https://genmagic.co/api/mcp/shorts` (Streamable HTTP). The price list and the link on which you hear a video first need no sign-in. For the rest you sign in with your GenMagic account in the browser (OAuth 2.1 with PKCE), the first time a tool needs it. No key to copy.

- **Cursor and Grok Bot:** add this folder as a plugin, or add the server address above.
- **Claude Code:** `claude plugin marketplace add founden-bot/genmagic-plugin`, then `claude plugin install genmagic-shorts@genmagic-media`.
- **Anything else that takes a remote MCP server:** paste the address.

## Price

The plugin is free. You pay GenMagic for the scenes that are filmed, at the price shown before it starts. The script, the narrator, captions, music and cutting are included, and a scene that fails is free. Current prices: https://genmagic.co/shorts-api#prices

## Data

Your idea or script, and any picture you give, go to GenMagic to make the video. Nothing is used to train models. https://genmagic.co/legal/privacy

Support: hello@genmagic.co. License: MIT.
