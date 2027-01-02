# GenMagic for Unreal Engine 5 (UE 5.3 - 5.6)

Generate seamless PBR-ready textures, concept art, transparent UI sprites, NPC dialogue voiceovers, ambient/boss soundtrack cues, and Sequencer cutscene previs clips directly into `/Game/GenMagic/` inside Unreal Engine 5 on one pay-as-you-go API key.

- **Pure Python 3 stdlib (zero C++ build, zero external pip packages):** Runs inside Unreal Engine 5's built-in **Python Editor Script Plugin** (`PythonScriptPlugin`) and from any terminal or CI pipeline.
- **$0 dry-run sprint quoting & hard budget caps:** Quote an entire 5-to-100 asset sprint manifest (`POST /api/v1/estimate`) for `$0` before spending a cent, and enforce `max_cost_usd` before generating.
- **One balance across 460+ frontier models:** Nano Banana 3, Muse Image 2, FLUX 2 Pro, Wan 3.0, Muse Video 2, Veo 3.1, Seedance 2.6, Kling 4.5, Lyria 4 music, and voiceover models. Pay-as-you-go credit packs start at $5 (valid 12 months, zero subscription required, failed renders cost $0).

## Quick Install (Unreal Engine 5.3 - 5.6)

1. Download the latest release zip (or clone this repo) into your Unreal project's `Plugins/GenMagicUnreal/` folder:
   ```bash
   git clone https://github.com/founden-bot/genmagic-unreal.git Plugins/GenMagicUnreal
   ```
2. In Unreal Editor, enable **Edit > Plugins > Python Editor Script Plugin** and **GenMagic AI Studio**, then restart the editor.
3. Get your pay-as-you-go API key at [genmagic.co/get-api-key](https://genmagic.co/get-api-key?utm_source=github&utm_medium=repo&utm_campaign=genmagic-unreal) ($0.50 free starter credit after email confirmation; studio packs from $5 to $1,000 at [genmagic.co/unreal](https://genmagic.co/unreal?utm_source=github&utm_medium=repo&utm_campaign=genmagic-unreal)) and set `GENMAGIC_API_KEY` in your OS environment.
4. Open **Tools > GenMagic AI Studio** in Unreal Editor, or run a sprint manifest from the Output Log / terminal.

## $0 Dry-Run Sprint Estimate (Terminal or Unreal Python)

Quote the bundled 5-asset vertical slice (cobblestone albedo texture + bronze door concept art + NPC blacksmith voiceover + Lyria 4 exploration loop + 5s Sequencer cutscene previs) for `$0` with no API key required:

```bash
python3 Content/Python/genmagic_unreal.py estimate examples/game-art-sprint-manifest.json --max-usd 5.00
```

Execute with a hard budget cap and auto-import into `/Game/GenMagic/`:

```bash
export GENMAGIC_API_KEY="gm_..."
python3 Content/Python/genmagic_unreal.py run examples/game-art-sprint-manifest.json --max-usd 5.00 --execute
```

Or inside Unreal Editor's Python console:

```python
from pathlib import Path
from genmagic_client import GenMagicClient
from genmagic_unreal import load_sprint_manifest, run_sprint_manifest

client = GenMagicClient()
manifest = load_sprint_manifest(Path("Plugins/GenMagicUnreal/examples/game-art-sprint-manifest.json"))
# Step 1: $0 dry-run quote
print(run_sprint_manifest(client, manifest, Path("Saved/GenMagic"), dry_run=True))
# Step 2: Generate and auto-import into /Game/GenMagic/Textures, /Audio, /Cinematics
print(run_sprint_manifest(client, manifest, Path("Saved/GenMagic"), dry_run=False, max_cost_usd=5.0))
```

## Live Documentation & Commercial Studio Packs

- Dedicated Unreal Engine 5 studio guide & live per-asset pricing: [https://genmagic.co/unreal](https://genmagic.co/unreal?utm_source=github&utm_medium=repo&utm_campaign=genmagic-unreal)
- Pay-as-you-go studio packs ($5 to $1,000, VAT/tax-ID invoices, up to 25 free team seats, optional Auto Top-Up): [https://genmagic.co/pricing](https://genmagic.co/pricing?utm_source=github&utm_medium=repo&utm_campaign=genmagic-unreal)
- Full OpenAPI 3.1 reference: [https://genmagic.co/developers](https://genmagic.co/developers?utm_source=github&utm_medium=repo&utm_campaign=genmagic-unreal)
