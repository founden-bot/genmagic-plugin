# Estimate -> Storyboard -> Batch Video -> Voiceover -> Free MP4 Join Starter

Run an entire script-to-finished-MP4 pipeline with one `GENMAGIC_API_KEY` and zero local FFmpeg setup.

## Dry-Run Price Check ($0, No Key Required)

```bash
# Node.js 18+ (genmagic@0.6.0)
npm install genmagic
node pipeline.mjs

# Python 3.9+ (genmagic@0.7.0)
pip install genmagic
python3 pipeline.py
```

## Full Paid Render + Free MP4 Stitch

```bash
export GENMAGIC_API_KEY=gm_live_...  # Free $0.50 key: https://genmagic.co/get-api-key?utm_source=github&utm_medium=starter-kit
node pipeline.mjs --run
# or
python3 pipeline.py --run
```
