# One ad, a version for every presenter or product

You have one ad that works. Give its link and a list of pictures, and get one MP4 for each picture: the same shots, room and movement, with that person or product in it.

## See the price first, without an account

Download [versions.py](versions.py) and [versions.csv](versions.csv) into one folder and run:

```sh
python3 versions.py --seconds 6
```

It uses the Python standard library. Only the length and the number of versions are sent. A version of a 6-second ad cost $0.71 in December 2026, and a 10-second one $1.18, at 720p with sound.

## Make the versions

[Get an API key](https://genmagic.co/get-api-key?utm_source=github&utm_medium=python&utm_campaign=ad-versions-python) and set `GENMAGIC_API_KEY` in your own environment.

```sh
python3 versions.py make --ad https://genmagic.co/examples/ugc/luma-serum-ad.mp4 --seconds 6
```

That is our example ad and the one line in the list: her bottle becomes a mug, and she says a new sentence. It shows the most it can cost and waits until you type `make 1`. Most versions take two to five minutes. The finished files land in the `versions` folder.

- **A price limit on every version.** If your ad is longer than the seconds you gave, that version is refused and nothing is charged.
- **A refused or failed version costs nothing** and does not stop the others.
- **Running it again within 24 hours with the same ad, picture and sentence** gives you the same video and does not charge again.
- If you close the window, `python3 versions.py collect` picks up what was started.

## Your own list

| Column | What goes in it |
| --- | --- |
| `name` | A short name, which becomes the file name |
| `picture` | A public https link to the picture of the person or product |
| `change` | What to replace, in a sentence. Put new spoken words in quotes |

Your ad needs a public https link too: MP4, MOV or WebM, 4 to 30 seconds. Use only videos you have the rights to, and only pictures of adults who agreed to appear in your ad.

## Other ways to do the same

- Without code: [replace a person or product in a video](https://genmagic.co/replace-person-in-video?utm_source=github&utm_medium=python&utm_campaign=ad-versions-python)
- In n8n: [the same as a workflow](https://github.com/founden-bot/genmagic-n8n-video-workflows/blob/main/setup/presenters.md)
- [Credit and plans](https://genmagic.co/pricing?utm_source=github&utm_medium=python&utm_campaign=ad-versions-python)
