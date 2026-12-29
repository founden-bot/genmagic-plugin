---
name: article-to-shorts
description: "Turn an article, a newsletter, release notes, a podcast transcript or a web page into one or more finished short videos. Use when someone wants to repurpose writing as shorts, announce a release on video, or make clips out of a long text."
---

# From a text to shorts

1. **Read the whole text**, and pick the points that surprise or help somebody who has not read it. One point is one short. Three good ones beat ten.
2. **Write each as a script of 60 to 80 words**, which is about 30 seconds:
   - the first sentence says the surprising part, without a greeting or a title;
   - then what happens, in short sentences that name things a camera can film;
   - the last sentence is the point, or where to read more.
   Take facts, names and numbers only from the text.
3. **Show the scripts** to the person and change what they want changed.
4. **Say the price of all of them.** Call `create_short` with `estimate_only: true` for one and multiply.
5. **Make the first one alone**, show it, then start the others: one `create_short` call for each script. Read each with `get_video`.
6. **Hand over a table**: the title, the link, a caption, and the part of the text it came from.

Release notes: say what somebody can do now that they could not do before. A screen recording shows software better than an invented scene, so use a short for the idea and the recording for the clicks.
