# GenMagic Music

Say what a song is about, or paste your lyrics, and your agent brings back the whole song: a singer, verses, choruses and a finished mix, in about half a minute.

- **Your words, sung as written.** Write the lyrics with your agent or hand over a finished text or poem. Every word is sung as it stands, in the language it is written in.
- **Instrumentals, jingles and themes.** A beat, background music for a video, a 15 second opening for a podcast.
- **The music video of the whole song.** For a song made here or one of your own. Your agent answers with a link on which you see the first pictures played to the music, and the full price, before you pay anything.
- **A cover.** Square, in the look of the song.

## Try

- "Write a birthday song for my sister Mia, who paints and is always late. Folk, a woman sings. Show me the words first."
- "Here are my lyrics. Sing them as a slow country duet."
- "Make a 15 second upbeat opening for my cooking podcast, no voice."
- "Make a music video for the song you just made: a night drive through the desert."

## Connect

Server: `https://genmagic.co/api/mcp/music` (Streamable HTTP). The price list and the link to a music video need no sign-in. For the rest you sign in with your GenMagic account in the browser (OAuth 2.1 with PKCE), the first time a tool needs it. No key to copy.

- **Cursor and Grok Bot:** add this folder as a plugin, or add the server address above.
- **Claude Code:** `claude plugin marketplace add founden-bot/genmagic-plugin`, then `claude plugin install genmagic-music@genmagic-media`.
- **Anything else that takes a remote MCP server:** paste the address.

## Price

The plugin is free. You pay GenMagic per song, whatever its length, and nothing for one that fails. There is no subscription. A music video has its own price, shown on its page before you pay. Current prices: https://genmagic.co/pay-as-you-go-ai-music-generator

## Rights and care

Hand in lyrics that are yours or that you may use. The plugin does not imitate a living singer by name. Say that a song was made with AI where a shop or a platform asks for it.

## Data

Your lyrics and any picture you give go to GenMagic to make the song or the video. Nothing is used to train models. https://genmagic.co/legal/privacy

Support: hello@genmagic.co. License: MIT.
