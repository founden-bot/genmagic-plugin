---
name: same-ad-new-face
description: "Put another presenter, product or outfit into a video ad that already exists, and keep the shots and the spoken words. Use when someone has an ad that works and wants it with other people, for other products, or for another audience."
---

# The same ad with someone or something else in it

1. **Get the ad as a link.** `edit_video` takes the id of a GenMagic video or the https address of the person's own file (MP4, MOV or WebM, up to 30 seconds). A file on a computer needs a link first.
2. **Get the pictures.** One clear picture of the new presenter or product. If it is attached to the chat, call `add_pictures`: it answers with a link the person adds it on.
3. **Ask whose face it is.** Only people who agreed to be in the ad, and never a well-known person.
4. **Write one change.** "Replace the woman with the man in the picture. He says the same words." or "Replace the bottle in her hand with the mug in the picture." Name what goes out and what comes in. Everything you do not name stays.
5. **Say the price before you start.** `list_models` gives the price per second of the editors; the result is as long as the ad.
6. **Make the first version alone.** Show it, and only then make the others, one `edit_video` call for each presenter or product. Read each with `get_video`.
7. **Hand over a table**: the version, who or what is in it, the link.

Look at the lettering on a product and at the hands before you call a version finished. A version that fails is not charged.
