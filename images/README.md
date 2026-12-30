# GenMagic Images

Ask for the picture where you need it, and your agent makes it, saves it into the project and writes the alt text.

- **Icons and logos as SVG.** Real vector files you can open, recolour and scale, one or a whole set in the same style.
- **Product photos from your own photo.** The product stays as it is; the setting, the light and the shape change.
- **Transparent cut-outs.** The background taken off any picture.
- **Edits.** Change one thing in a picture and keep the rest, or keep a person, a product or a logo the same over many pictures.
- **Whole sets.** One picture for each product or each feature, with the price of all of it before it starts.
- **A picture that moves.** Turn a finished one into a short clip for the top of a page.

## Try

- "Look at the empty states in this app and make an illustration for each, in the colours we use. Tell me the price first."
- "Make our six feature icons as SVG, one line weight, and put them in public/icons."
- "Here is a photo of the mug. Show it on a kitchen table in morning light, 4:5, and give me a cut-out too."
- "Make a share image for this page, 1200 by 630, with room for the title on the left."

## Connect

Server: `https://genmagic.co/api/mcp/images` (Streamable HTTP). The price list needs no sign-in. For the rest you sign in with your GenMagic account in the browser (OAuth 2.1 with PKCE), the first time a tool needs it. No key to copy.

- **Cursor and Grok Bot:** add this folder as a plugin, or add the server address above.
- **Claude Code:** `claude plugin marketplace add founden-bot/genmagic-plugin`, then `claude plugin install genmagic-images@genmagic-media`.
- **Anything else that takes a remote MCP server:** paste the address.

## Price

The plugin is free. You pay GenMagic per picture, by the model that draws it, and nothing for one that fails. There is no subscription. Current prices: https://genmagic.co/image-api-pricing

## Rights and care

Show a product as it is. The plugin copies no living artist by name and no logo that belongs to somebody else, and it does not pass an AI person off as a real customer.

## Data

What you ask for and any picture you give go to GenMagic to make the result. Nothing is used to train models. https://genmagic.co/legal/privacy

Support: hello@genmagic.co. License: MIT.
