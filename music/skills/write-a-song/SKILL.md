---
name: write-a-song
description: "Write and sing a whole song: from an idea, from facts about a person or a place, or from lyrics or a poem the person already has. Use when someone wants a song, a birthday or wedding song, a rap, a song for children, a team or brand anthem, or says 'sing this' or 'turn my lyrics into a song'."
---

# One whole song

`generate_music` sings a finished song in about half a minute. Each call makes one and is charged once, so the words come first.

1. **Settle the words.**
   - The person has lyrics or a poem: keep every word and its order. Only put the parts under their names, each on a line of its own: `[Verse 1]`, `[Chorus]`, `[Verse 2]`, `[Bridge]`, `[Outro]`.
   - The person has an idea: ask for two or three things only they know (a name, a habit, a place, a joke), then write it. Things you can see beat praise: "paint on both her sleeves" says more than "so creative".
   - Two verses, a chorus that comes back and a bridge make two to three minutes. Keep lines short enough to sing in one breath.
2. **Show the words and wait for a yes.** Changing a line now is free.
3. **Describe the sound in one or two sentences** for `prompt`: the kind of music, the tempo, two or three instruments, who sings and how. "Warm indie folk at 92 BPM, fingerpicked guitar and brushed drums, a woman sings close to the microphone." Never name a living singer to imitate; say what you like about the sound.
4. **Say the price.** `list_models` with category `audio` and audio_kind `music` has it. It is the same for a short and a long song.
5. **Call `generate_music` once** with `prompt`, `lyrics` and `title`.
6. **Hand it over** with the link and the words. A name sung wrong? Spell it the way it sounds in `lyrics` and sing it again, after saying what that costs.

Then offer one next thing that fits: a square cover with `generate_image`, or the music video (skill `music-video`).
