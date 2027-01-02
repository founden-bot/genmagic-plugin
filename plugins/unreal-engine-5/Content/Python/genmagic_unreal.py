"""
Unreal Engine 5 sprint asset pipeline & Content Browser importer for GenMagic.

Supports both:
  1. Inside Unreal Engine 5.3-5.6 Editor (auto-imports textures, sprites, voiceovers,
     music cues, and cutscene MP4s into /Game/GenMagic/... via unreal.AssetToolsHelpers).
  2. Standalone CLI dry-run quoting ($0) and batch asset generation for CI / technical artists.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Dict, List, Optional

from genmagic_client import GenMagicClient, GenMagicError, GeneratedFile, KEY_URL, PRICING_URL

ASSET_SUBFOLDERS: Dict[str, str] = {
    "texture": "/Game/GenMagic/Textures",
    "image": "/Game/GenMagic/ConceptArt",
    "sprite": "/Game/GenMagic/Sprites",
    "speech": "/Game/GenMagic/Audio/Dialogue",
    "music": "/Game/GenMagic/Audio/Music",
    "video": "/Game/GenMagic/Cinematics",
}

DEFAULT_MODELS: Dict[str, str] = {
    "texture": "google/gemini-nano-banana-3",
    "image": "google/gemini-nano-banana-3",
    "sprite": "meta/muse-image-2",
    "speech": "openai/gpt-audio-mini",
    "music": "google/lyria-4",
    "video": "meta/muse-video-2",
}

DEFAULT_EXTS: Dict[str, str] = {
    "texture": ".png",
    "image": ".png",
    "sprite": ".png",
    "speech": ".mp3",
    "music": ".mp3",
    "video": ".mp4",
}


def sanitize_asset_name(raw: str) -> str:
    """Turn any manifest item id or title into a valid Unreal Content Browser asset name."""
    cleaned = re.sub(r"[^A-Za-z0-9_]+", "_", raw.strip()).strip("_")
    if not cleaned:
        return "GM_Asset"
    if cleaned[0].isdigit():
        cleaned = f"GM_{cleaned}"
    return cleaned[:64]


@dataclass
class SprintQuote:
    total_cents: float
    item_quotes: List[Dict[str, Any]]
    within_budget: bool
    max_total_cents: Optional[int]


def load_sprint_manifest(manifest_path: Path) -> Dict[str, Any]:
    data = json.loads(manifest_path.read_text(encoding="utf-8"))
    if not isinstance(data, dict) or not isinstance(data.get("assets"), list) or not data["assets"]:
        raise GenMagicError("Sprint manifest must be a JSON object with a non-empty 'assets' array.")
    return data


def estimate_sprint_manifest(
    client: GenMagicClient,
    manifest: Dict[str, Any],
    max_cost_usd: Optional[float] = None,
) -> SprintQuote:
    """Quote every asset in a sprint manifest at $0 before generating anything."""
    item_quotes: List[Dict[str, Any]] = []
    total_cents = 0.0
    cap_usd = max_cost_usd if max_cost_usd is not None else manifest.get("max_cost_usd")
    max_total_cents = int(round(float(cap_usd) * 100)) if cap_usd is not None else None

    for idx, asset in enumerate(manifest["assets"]):
        kind = str(asset.get("kind") or "image").lower()
        if kind not in ASSET_SUBFOLDERS:
            raise GenMagicError(f"Asset #{idx + 1} has unsupported kind '{kind}'. Expected one of: {', '.join(ASSET_SUBFOLDERS)}.")
        model = str(asset.get("model") or DEFAULT_MODELS[kind])
        name = sanitize_asset_name(str(asset.get("name") or f"{kind}_{idx + 1}"))
        duration = asset.get("duration") if kind == "video" else None
        resolution = asset.get("resolution") if kind == "video" else None
        generate_audio = asset.get("generate_audio") if kind == "video" else None
        quote = client.estimate_cost(
            model=model,
            count=1,
            duration=duration,
            resolution=resolution,
            generate_audio=generate_audio,
        )
        cents = _extract_quote_cents(quote)
        total_cents += cents
        item_quotes.append(
            {
                "name": name,
                "kind": kind,
                "model": model,
                "destination": str(asset.get("destination") or ASSET_SUBFOLDERS[kind]),
                "estimated_cents": round(cents, 3),
                "estimated_usd": round(cents / 100.0, 4),
            }
        )

    within = True if max_total_cents is None else total_cents <= max_total_cents
    return SprintQuote(
        total_cents=round(total_cents, 3),
        item_quotes=item_quotes,
        within_budget=within,
        max_total_cents=max_total_cents,
    )


def import_into_unreal(
    file_path: Path,
    destination_path: str,
    asset_name: Optional[str] = None,
    unreal_module: Any = None,
) -> Optional[str]:
    """Import a downloaded file into the Unreal Engine Content Browser when running inside UE5."""
    ue = unreal_module
    if ue is None:
        try:
            import unreal as ue  # type: ignore
        except ImportError:
            return None

    task = ue.AssetImportTask()
    task.filename = str(file_path.resolve())
    task.destination_path = destination_path
    if asset_name:
        task.destination_name = sanitize_asset_name(asset_name)
    task.replace_existing = True
    task.automated = True
    task.save = True

    asset_tools = ue.AssetToolsHelpers.get_asset_tools()
    asset_tools.import_asset_tasks([task])
    imported = getattr(task, "imported_object_paths", None)
    if imported:
        return str(imported[0])
    return f"{destination_path.rstrip('/')}/{task.destination_name or file_path.stem}"


def run_sprint_manifest(
    client: GenMagicClient,
    manifest: Dict[str, Any],
    output_dir: Path,
    dry_run: bool = True,
    max_cost_usd: Optional[float] = None,
    unreal_module: Any = None,
) -> Dict[str, Any]:
    """
    Quote a game-art sprint manifest ($0), enforce its hard budget cap, and optionally
    generate + import every asset straight into Unreal Engine /Game/GenMagic/.
    """
    quote = estimate_sprint_manifest(client, manifest, max_cost_usd=max_cost_usd)
    if not quote.within_budget:
        cap_str = f"${quote.max_total_cents / 100:.2f}" if quote.max_total_cents is not None else "n/a"
        raise GenMagicError(
            f"Sprint quote ${quote.total_cents / 100:.2f} exceeds max budget cap {cap_str}. "
            f"Raise max_cost_usd or switch to lower-cost draft models before generating.",
            code="budget_cap_exceeded",
        )
    if dry_run:
        return {
            "dry_run": True,
            "asset_count": len(quote.item_quotes),
            "estimated_total_usd": round(quote.total_cents / 100.0, 4),
            "max_budget_usd": round(quote.max_total_cents / 100.0, 2) if quote.max_total_cents is not None else None,
            "items": quote.item_quotes,
        }

    results: List[Dict[str, Any]] = []
    output_dir.mkdir(parents=True, exist_ok=True)
    for idx, asset in enumerate(manifest["assets"]):
        kind = str(asset.get("kind") or "image").lower()
        model = str(asset.get("model") or DEFAULT_MODELS[kind])
        name = sanitize_asset_name(str(asset.get("name") or f"{kind}_{idx + 1}"))
        dest_ue = str(asset.get("destination") or ASSET_SUBFOLDERS[kind])
        ext = DEFAULT_EXTS[kind]
        local_file = output_dir / kind / f"{name}{ext}"
        prompt = str(asset.get("prompt") or asset.get("text") or "").strip()
        if not prompt:
            raise GenMagicError(f"Asset '{name}' is missing 'prompt' (or 'text').")

        if kind in ("texture", "image", "sprite"):
            gen = client.generate_image(
                prompt=prompt,
                output_path=local_file,
                model=model,
                aspect_ratio=str(asset.get("aspect_ratio") or "1:1"),
            )
        elif kind == "speech":
            gen = client.generate_speech(
                text=prompt,
                output_path=local_file,
                model=model,
                voice=str(asset.get("voice") or "alloy"),
            )
        elif kind == "music":
            gen = client.generate_music(
                prompt=prompt,
                output_path=local_file,
                model=model,
                instrumental=bool(asset.get("instrumental", True)),
            )
        elif kind == "video":
            started = client.create_video(
                prompt=prompt,
                model=model,
                duration=int(asset.get("duration") or 5),
                resolution=str(asset.get("resolution") or "720p"),
                aspect_ratio=str(asset.get("aspect_ratio") or "16:9"),
                generate_audio=bool(asset.get("generate_audio", False)),
            )
            vid_id = str(started.get("id") or started.get("video_id") or "")
            if not vid_id:
                raise GenMagicError(f"Video creation for '{name}' returned no job id.", payload=started)
            gen = client.poll_video(vid_id, local_file)
        else:
            raise GenMagicError(f"Unsupported asset kind '{kind}'.")

        ue_path = import_into_unreal(gen.local_path, dest_ue, asset_name=name, unreal_module=unreal_module)
        results.append(
            {
                "name": name,
                "kind": kind,
                "model": gen.model,
                "local_path": str(gen.local_path),
                "unreal_path": ue_path,
                "cost_cents": gen.cost_cents,
            }
        )

    return {
        "dry_run": False,
        "asset_count": len(results),
        "estimated_total_usd": round(quote.total_cents / 100.0, 4),
        "results": results,
    }


def _extract_quote_cents(quote: Dict[str, Any]) -> float:
    for key in ("total_cents", "estimated_total_cents", "cost_cents", "unit_cost_cents"):
        val = quote.get(key)
        if isinstance(val, (int, float)):
            return float(val)
    for key in ("total_usd", "estimated_total_usd", "cost_usd", "unit_cost_usd"):
        val = quote.get(key)
        if isinstance(val, (int, float)):
            return float(val) * 100.0
    est = quote.get("estimate")
    if isinstance(est, dict):
        return _extract_quote_cents(est)
    return 0.0


def main(argv: Optional[List[str]] = None) -> int:
    parser = argparse.ArgumentParser(
        prog="genmagic_unreal",
        description="GenMagic Unreal Engine 5 game-art sprint estimator & batch asset importer.",
    )
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_est = sub.add_parser("estimate", help="Quote every asset in a sprint manifest ($0, no API key required).")
    p_est.add_argument("manifest", type=Path, help="Path to sprint manifest JSON.")
    p_est.add_argument("--max-usd", type=float, default=None, help="Optional hard budget cap in USD.")

    p_run = sub.add_parser("run", help="Generate and import assets from a sprint manifest.")
    p_run.add_argument("manifest", type=Path, help="Path to sprint manifest JSON.")
    p_run.add_argument("--out", type=Path, default=Path("./GenMagicOutput"), help="Local staging directory.")
    p_run.add_argument("--max-usd", type=float, default=None, help="Hard budget cap in USD.")
    p_run.add_argument("--execute", action="store_true", help="Actually spend credit and generate (omit for $0 dry run).")

    sub.add_parser("usage", help="Check GenMagic balance, 30d spend, and Auto Top-Up status.")

    args = parser.parse_args(argv)
    client = GenMagicClient()

    try:
        if args.cmd == "estimate":
            manifest = load_sprint_manifest(args.manifest)
            out = run_sprint_manifest(client, manifest, Path("./GenMagicOutput"), dry_run=True, max_cost_usd=args.max_usd)
            print(json.dumps(out, indent=2))
            return 0
        if args.cmd == "run":
            manifest = load_sprint_manifest(args.manifest)
            out = run_sprint_manifest(client, manifest, args.out, dry_run=not args.execute, max_cost_usd=args.max_usd)
            print(json.dumps(out, indent=2))
            return 0
        if args.cmd == "usage":
            print(json.dumps(client.get_usage(), indent=2))
            return 0
    except GenMagicError as err:
        print(f"Error: {err}", file=sys.stderr)
        if err.status in (401, 402):
            print(f"Key / Credit Packs: {err.top_up_url or PRICING_URL}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
