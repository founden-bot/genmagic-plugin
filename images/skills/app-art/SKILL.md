---
name: app-art
description: "Pictures for the app or website in this project: an opening image, illustrations for empty states and onboarding, backgrounds, a share image. Use when a page needs a picture, when placeholders should become real art, or when someone says 'add an image here' or 'this page looks empty'."
---

# Art that belongs to this project

1. **Look before you ask.** Read the colours, the typeface and the pictures the project has (theme file, CSS variables, `public/`). Say in one sentence what look they share. New pictures follow it.
2. **List what is needed:** where each one goes, its shape in pixels and what it should tell a visitor. A picture that tells nothing is left out.
3. **Say the price of all of it.** `list_models` with category `image` has the price of each model. Three pictures or more: `create_batch` with `type: "image"` and `estimate_only: true` says it for the set. Wait for a yes.
4. **Make one first** with `generate_image`, show it, and settle the style on that one. Then make the rest, passing the first as `image` so they match.
5. **Describe what is in it, where the light comes from and what stays empty.** "Room for a headline on the left third" keeps text readable. Name the colours by hex. Leave words out of the picture: set them in HTML.
6. **Save it into the project.** Download the file, give it a name that says what it shows, put it where the project keeps pictures, and use the project's own image component with width, height and alt text. Never link a page to the address you were given.

For a picture that moves at the top of a page: `create_video` with the finished picture as `image`, a slow camera and no sound. Keep the still as its poster.
