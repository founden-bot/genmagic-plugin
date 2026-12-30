---
name: logo-and-icons
description: "Logos, app icons and icon sets as SVG files that can be edited and scaled. Use when someone needs a logo, a favicon, an app icon, an icon for each feature, or asks for SVG or vector art."
---

# Marks that stay sharp

1. **Ask what it stands for** and where it is seen smallest. A favicon is 16 pixels: one shape, one or two colours, no fine lines, no words.
2. **Say the price.** `list_models` with category `image` and search `vector` has the models that answer with SVG.
3. **Make one** with `generate_image`, `model: "recraft/recraft-v4.1-vector"`, and `type: "logo"` for a logo. Describe one idea: "A paper boat seen from the side, two flat shapes, #0F4C81 on white, no outline, no text."
4. **A set shares its rules.** Write them once (corner, line weight, colours, how much of the square is filled) and put them in every prompt, or in `style` when you make the set with `create_batch`.
5. **Clean the file before it goes in:** remove a background rectangle when the icon should be transparent, set `viewBox` and drop fixed width and height, use `currentColor` for a one-colour icon.
6. **Look at it small** (16, 32 and 64 pixels) before you call it done.

A wordmark is set in a real typeface, in code or a design tool: letters drawn by a model are often a little wrong. Copy nobody's logo, and say that a trademark search is theirs to do before they register one.
