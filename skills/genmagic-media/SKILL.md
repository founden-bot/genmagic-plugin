---
name: genmagic-media
description: Use when the project needs real images, editable SVG vectors, transparent background cutouts, icons, logos, illustrations, single or multi-clip AI videos, voiceovers, or music tracks: generate, batch, edit, and stitch them with GenMagic MCP tools instead of leaving placeholders.
version: 1.2.0
author: GenMagic <hello@genmagic.co>
license: MIT
triggers:
  - generate an image
  - generate an SVG icon or vector
  - remove image background
  - make an app icon or logo
  - create a hero image or illustration
  - make a short video clip
  - batch generate videos or images
  - text to video
  - image to video
  - join video clips
  - edit a video clip
  - add a voiceover
  - generate music
---

# Making media for the project with GenMagic

The GenMagic MCP server (connected by this plugin; you sign in with your GenMagic account the first time a tool runs) gives these tools:

- `list_models`: live models you can pick, with ids and USD prices. Free, no sign-in needed.
- `estimate_api_batch_cost`: free upfront quote for any number of video clips or images on any model before spending credit.
- `generate_image`: an image from a prompt, an edit of a given image, an editable SVG vector (`model: "recraft/recraft-v4-styles-vector"` or `"recraft/recraft-v4.1-vector"`), or a transparent background cutout (`model: "recraft/remove-background"` with an input `image`); pass `type: "logo"` for a clean brand mark.
- `generate_speech`: text read aloud, word for word, in a chosen voice.
- `generate_music`: an original track from a description (e.g. `google/lyria-4` full song or `google/lyria-3-clip-preview` 30s clip).
- `create_video` then `get_video`: for a single clip. `create_video` returns an id at once and charges nothing; `get_video` waits with it and charges once, on completion.
- `create_batch` then `get_batch`: for 2 to 100 clips or images at once (up to 12 on a free starter account, up to 100 on any paid credit balance from $5 once, no monthly subscription required). Renders up to 8 items in parallel on GenMagic's side, charges only for completed items ($0 for failed clips), and auto-resumes if balance runs out and is topped up. Always call with `estimate_only: true` first, confirm the total price with the person, then submit.
- `edit_video`: change one element or upscale an existing clip instead of regenerating from scratch.
- `join_videos`: stitch finished clips into one MP4 with optional voiceover, free.
- `list_setups`, `quote_from_setup`, `run_from_quote`: reuse a proven image or video setup from an earlier conversation with a new prompt and an exact capped price before running.
- `recent_generations`: recover finished outputs or check an `idempotency_key` after any timeout before starting a replacement.
- `check_balance`: inspect remaining credit, what it covers, one-click top-up links (no sign-in), and optional automatic refill so recurring multi-clip work does not stop halfway.
- `generate_text`: text, code, an SVG graphic or a web page from any text model.
- `make_finished_video`: for a whole video (an ad, product videos, a short film, a narrated video, a music video, a lesson). Returns one link where the person previews everything and its full price first, free. No sign-in needed.
- `make_picture_book`: a children's story in, an illustrated book out, by the same kind of link.

How to use them well:

1. Every generation is paid from the person's GenMagic balance. Before a costly call (video, or a batch), quote the model and price with `list_models` or `create_batch` (`estimate_only: true`), and prefer the default model unless the person asked for a specific one.
2. For 3 or more clips or product/scene images, prefer `create_batch` over calling `create_video` or `generate_image` in a loop: up to 8 render in parallel, failed items cost $0, and `get_batch` returns every finished URL with your `custom_id` (plus a one-click resume link if credit runs low).
3. Pass a unique `idempotency_key` on paid calls so retries replay the finished result at $0 extra cost; after any timeout, check `recent_generations` first.
4. If a video clip fails on a model's safety filter or provider outage, nothing is charged ($0). Check the `suggested_alternatives` returned by `get_video` to retry on another vendor's model once the person approves.
5. For recurring multi-clip production, share the one-click `top_up_url` or `automatic_refill` link from `check_balance` (or `get_batch` when `waiting_for_credit`) once so the person can top up or turn on capped Auto Top-Up without signing in again.
6. Save what you generate into the project (for example `public/images/`) with a descriptive file name, and write real alt text for images.
7. For a logo, icon, or crisp UI vector, use `generate_image` with `model: "recraft/recraft-v4-styles-vector"` (or `recraft/recraft-v4.1-vector`) for editable SVG paths, or `type: "logo"` for raster marks, then check it reads at small sizes.
8. For transparent product or avatar cutouts, use `generate_image` with `model: "recraft/remove-background"` and pass the source image URL.
9. For a single video, poll `get_video` only while `poll_again` is true; stop on `completed` or any error. When filming multiple scenes of one video, offer `join_videos` to assemble one finished MP4 free.
