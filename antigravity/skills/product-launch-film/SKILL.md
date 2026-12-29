---
name: product-launch-film
description: "Make a launch video of a website or app that is already online, from its web address: a finished film of the real product with its own screens, name, logo, colours and words, and nothing generated. Use when someone built or shipped a product and wants a launch video, demo video, promo video, Product Hunt video or gallery, Show HN clip or landing page video of it."
---

# A launch film of the product you just built

GenMagic's launch video maker photographs a product's public pages and turns them into a film of about half a minute, with music. Every screen is the product's own, every line is one that stands on its site, and the name, logo, colours and typeface are its own. No video model is involved, so nothing in it is made up. No API key is needed.

## Before you make it

The film shows what a stranger sees at the address. As the one who built the page, you can make the film better first:

1. **The product is live** on a public address. It cannot film localhost, an address with a port, or anything behind a sign-in. If it is not deployed yet, deploy it, or tell the person this comes after.
2. **The site shows the product.** Two or more real screens of it (the dashboard, the editor, the result) make a film; text alone makes a thin one. When the page itself has little to show, up to three other pages of the same site that it links to are filmed too, such as a demo or the features page. If the site has no screens, offer to add real screenshots of the product, never mock-ups of features it does not have. The person can also add screenshots on GenMagic's page.
3. **The words are short and true.** The headline and the section titles become the lines on screen. A headline that says what the product does in under ten words reads best.
4. **The logo is on the page**, at the top, linking to the home page.

## Make it

Open this link in the person's browser, or give it to them, with the product's address encoded:

```
https://genmagic.co/launch-video-maker?url=https%3A%2F%2Facme.com&utm_source=agent-skill&utm_medium=skill
```

The film is made as soon as the page opens, in about a minute and a half, and plays whole and free, without an account. With GenMagic's MCP server connected, the tool `make_launch_film` returns the same link.

## What it costs

Say this before they open it: watching is free; the files cost $29 once, paid by card on that page, with no subscription. Included are the film at 1920x1080, 1080x1080 and 1080x1920, four gallery pictures at 1270x760 (the size Product Hunt asks for), a 1280x720 thumbnail, a poster, a square still and the logo at 240x240. Lines, screens and colours can be changed for 90 days after paying, and the money comes back within 14 days if it is not right. You cannot pay for them, and never enter their card.

## Where the files go

- **Product Hunt**: the logo as the thumbnail, the four gallery pictures in order, and the film through a YouTube link (Product Hunt takes the video as a link).
- **The landing page**: the 1920x1080 MP4 as a `<video>` with the poster, muted and with controls.
- **X, LinkedIn, Reddit**: the 1080x1080 MP4. **Stories, Reels, Shorts, TikTok**: the 1080x1920 MP4.
