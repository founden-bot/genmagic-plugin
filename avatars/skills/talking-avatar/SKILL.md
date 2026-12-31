---
name: talking-avatar-presenter
description: Quote and generate AI talking avatar clips, spokesperson videos, and multilingual presenter batches via GenMagic Avatars (HeyGen Avatar 6 Turbo, Avatar IV, HeyGen Video, and studio voiceovers).
---

# Talking Avatar & Spokesperson Workflow

1. Quote live pricing first by calling `list_models` (category `video` for HeyGen avatar models, category `audio` for speech).
2. If the user has their own presenter photo attached in chat, call `add_pictures` to hand them a private upload link, then `my_pictures` (or `list_cast` to reuse a saved Studio presenter, or `generate_image` to create a studio presenter portrait first).
3. For a single clip, call `create_video` with the chosen HeyGen avatar model (`heygen/heygen-avatar-6-turbo`, `heygen/avatar-iv`, or `heygen/heygen-video-1`) and poll `get_video` with the exact returned id only while `poll_again` is true.
4. For multiple scripts or languages, call `create_batch` with `estimate_only: true` first, confirm the total with the user, then run and optionally stitch clips with `join_videos` (free).
5. Before saving a recurring presenter schedule, call `plan_routine` so the user sees the monthly estimate and funding link.
