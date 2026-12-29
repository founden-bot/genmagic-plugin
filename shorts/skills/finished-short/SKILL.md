---
name: finished-short
description: "Make one finished short video from an idea or a script, with filmed scenes, a narrator, captions and music. Use when someone wants a short, a reel, a TikTok, a YouTube Short, a faceless or narrated video, an explainer, or says 'make a video of this script'. Not for a single clip of a few seconds."
---

# One finished short

`create_short` makes the whole video. There is nothing to cut together afterwards.

1. **Get the words right.**
   - The person has a script: pass it whole and unchanged in `words`. It is read word for word and lasts as long as it takes to read, about 14 words for every 6 seconds.
   - The person has an idea: write it in one or two sentences that hold the surprise. "Why the Romans had ice in summer: they carried snow from the mountains and buried it in straw" makes a better short than "Roman ice".
   - Leave out every fact, number and quote you did not check.
2. **Settle three things**, and choose sensibly when they did not say: how long (`seconds`, 30 is usual), where it goes (`aspect_ratio` 9:16 for TikTok, Reels and Shorts, 16:9 for YouTube, 1:1 for a feed), and which language.
3. **Someone or something must be recognised?** Pass pictures in `images`. A picture attached to the chat cannot reach the tool: call `add_pictures` and give the person the link.
4. **Say the price first.** Call `create_short` with `estimate_only: true`, tell the person, and start once they agree. For a first try, `resolution: "480p"` costs less, and the finished file has the same size and equally sharp captions.
5. **Follow it.** Call `get_video` with the id while `poll_again` is true. It takes a few minutes and goes on by itself if you stop.
6. **Hand it over** with the link, the title, a caption of one or two lines, and three to five hashtags that fit. Say that it was made with AI where the platform asks for it.

If the person wants to hear it before they pay, or has no account, call `make_finished_video` with `kind: "narrated_video"` and give them the link.

If the balance is too low, the answer names the short it does cover. Offer that one, and the link to add credit. Never start the same short twice.
