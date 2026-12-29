---
name: genmagic-media
description: Use when the project needs a real image, editable SVG vector, transparent background cutout, icon, logo, illustration, short video clip, voiceover or music track (a hero image, an app icon, a product shot, a demo clip, a sound): generate it with the GenMagic MCP tools instead of leaving a placeholder.
version: 1.1.0
author: GenMagic <hello@genmagic.co>
license: MIT
triggers:
  - generate an image
  - generate an SVG icon or vector
  - remove image background
  - make an app icon or logo
  - create a hero image or illustration
  - make a short video clip
  - text to video
  - add a voiceover
  - generate music
---

# Making media for the project with GenMagic

The GenMagic MCP server (connected by this plugin; you sign in with your GenMagic account the first time a tool runs)
gives these tools:

- `list_models`: the models you can pick, with ids and prices. Free, no sign-in needed.
- `generate_image`: an image from a prompt, an edit of a given image, an editable SVG vector (`model: "recraft/recraft-v4-styles-vector"` or `"recraft/recraft-v4.1-vector"`), or a transparent background cutout (`model: "recraft/remove-background"` with an input `image`); pass `type: "logo"` for a clean brand mark.
- `generate_speech`: text read aloud, word for word, in a chosen voice.
- `generate_music`: an original track from a description (e.g. `google/lyria-4` full song or `google/lyria-3-clip-preview` 30s clip).
- `create_video` then `get_video`: a clip is a job. `create_video` returns an id at once and charges nothing;
  `get_video` returns the clip when it is ready and charges once, on completion.
- `generate_text`: text, code, an SVG graphic or a web page from any text model.
- `make_finished_video`: for a whole video and not one clip (an ad, product videos, a short film, a narrated video, a music video, a lesson). It answers
  with one link: the person sees all of it and its full price first, free, and one press makes it. No sign-in needed.
- `make_picture_book`: a children's story in, an illustrated book out, by the same kind of link.

How to use them well:

1. Every generation is paid from the person's GenMagic balance. Before a costly call (video, or several images), say
   which model you will use and its price from `list_models`, and prefer the default model unless the person asked for
   a specific one.
2. Save what you generate into the project (for example `public/images/`) with a descriptive file name, and write
   real alt text for images.
3. For a logo, icon, or crisp UI vector, use `generate_image` with `model: "recraft/recraft-v4-styles-vector"` (or `recraft/recraft-v4.1-vector`) for editable SVG paths, or `type: "logo"` for raster marks, then check it reads at small sizes.
4. For transparent product or avatar cutouts, use `generate_image` with `model: "recraft/remove-background"` and pass the source image URL.
5. For video, poll `get_video` every 15 to 30 seconds; clips usually take one to five minutes.
