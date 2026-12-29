# GenMagic

This power makes the media a project needs: images, transparent cutouts, editable SVG, video clips with sound, voiceovers and music. It works through GenMagic's hosted MCP server. The first tool that needs an account opens a sign-in in the browser; no API key goes into a file.

## What it covers

- **Pictures and clips for the project** (`genmagic-media` skill): a hero image, a product shot, a demo clip, an app icon, saved into the repository instead of a placeholder.
- **A launch film from a web address** (`product-launch-film` skill): the real screens, name and words of a site that is already online.
- **Videos on a schedule** (`genmagic-scheduled-videos` skill): the price of a month first, then the routine to save, with a ceiling on every run.
- **Several cuts of one film** (`genmagic-video-cuts` skill): shared footage is made once.

## Before anything is made

Everything is paid from the person's GenMagic balance. `list_models` and the estimate tools are free and give live prices. Say which model and what it costs, and make it once the person agrees. A clip that fails is not charged.

## Building video into the product itself

For an app that makes clips for its own users, use the REST API rather than these tools: https://genmagic.co/developers. A batch takes up to 12 pieces pay-as-you-go and up to 100 on a monthly plan.
