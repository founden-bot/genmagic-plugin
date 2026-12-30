---
name: music-video
description: "Make the music video of a whole song, made here or the person's own. Use when someone has a finished song or an MP3 and wants a video for YouTube, a lyric or story video, or asks what a music video would cost."
---

# The video of a whole song

`make_finished_video` with `kind: "music_video"` answers with one link. It costs nothing to call, and the person needs no account to open it.

1. **Ask what they want to see**, in a sentence or two: the story, who is in it, the place, the look. If they leave it to you, take it from the lyrics and say what you chose.
2. **The song.** Made here: pass the address `generate_music` returned as `song_url`, and its name as `song_name`. Their own: leave `song_url` out, and tell them to add the file on the page.
3. **Someone must be recognised in it?** A picture attached to the chat cannot reach the tool. Call `add_pictures`, give them the link, read the addresses with `my_pictures` and pass them as `pictures`.
4. **Where it goes:** `16:9` for YouTube, `9:16` for TikTok, Reels and Shorts.
5. **Give them the link as it is.** The page listens to the song, plans scenes that change with its verses and choruses, and plays the first pictures to the music. It shows the full price, and nothing is charged until they press.

Do not make single clips instead: a clip lasts a few seconds and does not have the song in it.
