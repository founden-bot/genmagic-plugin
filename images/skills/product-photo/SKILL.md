---
name: product-photo
description: "Product photos from a photo the person already has: a new setting, a white or transparent background, other shapes for a shop, a marketplace or an ad. Use for shop listings, catalogues, menus, and requests such as 'put this on a table', 'remove the background' or 'make this 4:5'."
---

# The same product, a better photo

1. **Get the photo's address.** A file in the project or on disk: call `add_pictures`, which answers with a link and, for a terminal, the one command that adds the file. Then `my_pictures` has its address. A picture pasted into the chat cannot be passed on.
2. **Background only?** `remove_background` with the address. Done in one step, for the price it states.
3. **A new setting:** `generate_image` with the photo as `image`. Say first what stays: "Keep the mug exactly as it is: its shape, its glaze, the print and its position." Then the setting, the light and the camera. Give `aspect_ratio` for where it goes (`1:1` for a listing, `4:5` for a feed).
4. **Compare it with the original** before you hand it over: the shape, the label, the count of parts, the colour. Where something differs, say so and make it again with that one thing named.
5. **A whole catalogue:** `create_batch` with `type: "image"`, one item for each photo, the setting once in `style`. `estimate_only: true` first.

Never add a part, a size or a material the product does not have. A buyer gets what is on the photo.
