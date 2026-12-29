---
name: genmagic
description: Generate AI images, video clips, speech, music, background cutouts, and multi-asset batches across 470+ models on GenMagic with live per-output pricing. Use when the user asks to create or edit images, render text-to-video or image-to-video clips, generate voiceovers or music, remove image backgrounds, run batch creative pipelines, or compare live AI media model prices.
version: 1.0.0
author: GenMagic
license: MIT
compatibility: Requires the genmagic MCP connection supplied by this Hermes plugin and GENMAGIC_API_KEY in the active profile.
---

# AI Media Generation with GenMagic

GenMagic provides one hosted MCP server (`https://genmagic.co/api/mcp`) covering 470+ live text, image, video, speech, and music models from a single balance.

## Prerequisites

This plugin enabled and `GENMAGIC_API_KEY` set in the active profile's `.env`. Without the key Hermes does not start the `genmagic` MCP server and these tools are absent: tell the user to create a key at https://genmagic.co/get-api-key?utm_source=hermes&utm_medium=skill (pay-as-you-go top-ups start at $5 and are valid for 12 months). Never ask the user to paste an API key in chat.

## Choosing the right tool

| Goal | Tool | Notes |
| --- | --- | --- |
| Check available models and live prices | `mcp__genmagic__list_models` | Free; filter by `category` (`image`, `video`, `speech`, `music`, `text`) |
| Estimate cost before spending | `mcp__genmagic__estimate_prompt_credits` | Free; run before large video or batch jobs |
| Check account credit balance | `mcp__genmagic__check_balance` | Free |
| Generate an image, SVG, or cutout | `mcp__genmagic__generate_image` | Returns hosted URL; pass `image_urls` for reference editing |
| Remove image background | `mcp__genmagic__remove_background` | Accepts public `https://` image URL |
| Generate a video clip | `mcp__genmagic__create_video` then `mcp__genmagic__get_video` | Async render; poll `get_video` until completed |
| Generate many clips or images at once | `mcp__genmagic__create_batch` then `mcp__genmagic__get_batch` | Up to 12 items on PAYG, up to 100 on monthly plans; supports dry-run estimate |
| Generate spoken voiceover | `mcp__genmagic__generate_speech` | Returns hosted audio URL |
| Generate original music | `mcp__genmagic__generate_music` | Returns hosted audio URL |

## Cost and safety hygiene

1. Call `list_models` or `estimate_prompt_credits` first whenever a user asks for video or multi-item batches so they know the exact USD cost before any credits are spent.
2. Never hardcode stale model IDs; pick current IDs from `list_models`.
3. For async video (`create_video`) or batch (`create_batch`) jobs, poll `get_video` or `get_batch` rather than submitting duplicate generation requests.
4. If the server reports insufficient balance, share the returned top-up link with the user and do not retry automatically.
