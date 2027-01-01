# GenMagic Ads

Video ads for a business or a product, made from the chat.

- **A finished ad.** Give a web address, a photo or two sentences. Your agent answers with one link: read every scene, hear the voice and see the price of the whole ad, free and without an account. One press films it and joins it with voice, music, captions, your logo and your contact details.
- **Many versions to test.** Other openings, settings or shapes of the same product, made at once, with the total price first.
- **The next ads, from what the last ones did.** Paste last week's table, add the export or a screenshot, or say it in words. You get a plan with the reason for each ad, set apart from luck, the same product and person in all of them, and the whole price. Nothing is made before you say yes. Every clip has a code in its name, so the next results find it. Example: https://genmagic.co/next-ads
- **The same ad with someone else in it.** Give the link to an ad you have and a picture of another presenter or product. The shots and the spoken words stay. Examples: https://genmagic.co/replace-person-in-video
- **Product photos.** Your product in a new setting, or cut out on a clear background.
- **A launch film.** Your live app or website, filmed from its real pages.

## Try

- "Make a 30-second ad for https://example.com for Instagram."
- "Here is a photo of my candle. Make a product video for TikTok."
- "Here is our ad and a photo of Tom, who agreed. Make the same ad with Tom in it."
- "Make six openings for this ad and tell me the price first."
- "Here is last week's export from my ad account. Plan the next eight ads from it and tell me what they cost."
- "Every Monday, read what last week's ads did and plan the next eight. Make nothing before I say yes."

## Connect

Server: `https://genmagic.co/api/mcp/ads` (Streamable HTTP). A finished ad, a launch film and the price list need no sign-in. For the rest you sign in with your GenMagic account in the browser (OAuth 2.1 with PKCE), the first time a tool needs it. No key to copy.

- **Cursor and Grok Bot:** add this folder as a plugin, or add the server address above.
- **Claude Code:** `claude plugin marketplace add founden-bot/genmagic-plugin`, then `claude plugin install genmagic-ads@genmagic-media`.
- **Anything else that takes a remote MCP server:** paste the address.

## Price

The plugin is free. You pay GenMagic for what is made, at the price shown before it starts, and nothing for what fails. Current prices: https://genmagic.co/pricing

## Data

What you ask for, and the pictures and web address you give, go to GenMagic to make the ad. A link from `make_finished_video` keeps them for 30 days. Nothing is used to train models. https://genmagic.co/legal/privacy

Support: hello@genmagic.co. License: MIT.
