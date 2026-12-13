"""FFmpeg Multi-Scene Vertical Short Stitcher powered by GenMagic Python SDK v0.2.1.

Generates 3 Veo/Seedance clips + voiceover + lo-fi music track on one API key, then stitches
them into a single 9:16 MP4 with FFmpeg. Failed renders cost $0.

Get an instant API key ($0.50 free): https://genmagic.co/get-api-key?utm_source=github&utm_medium=workflow-template&utm_campaign=14-ffmpeg-multi-scene-shorts-stitcher
"""
import os
import subprocess
from pathlib import Path
from genmagic import GenMagic

def stitch_scenes(scenes: list[str], narration: str, out_file: str = "final_short.mp4") -> str:
    api_key = os.environ.get("GENMAGIC_API_KEY")
    if not api_key:
        raise RuntimeError("Set GENMAGIC_API_KEY from https://genmagic.co/get-api-key?utm_source=github&utm_medium=workflow-template&utm_campaign=14-ffmpeg-multi-scene-shorts-stitcher")
    gm = GenMagic(api_key=api_key, client="ffmpeg-stitcher/1.0")
    work = Path("build_short")
    work.mkdir(exist_ok=True)
    clip_paths = []
    for i, prompt in enumerate(scenes, 1):
        clip = gm.video(prompt, model="bytedance/seedance-2.0-mini", aspect_ratio="9:16", duration=5, sound=False)
        dest = work / f"scene_{i}.mp4"
        clip.save(str(dest))
        clip_paths.append(dest)
    vo_path = work / "voiceover.mp3"
    gm.speech(narration).save(str(vo_path))
    concat_file = work / "concat.txt"
    concat_file.write_text("\n".join(f"file '{p.resolve()}'" for p in clip_paths) + "\n")
    subprocess.run([
        "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_file),
        "-i", str(vo_path), "-c:v", "copy", "-c:a", "aac", "-shortest", out_file,
    ], check=True)
    return out_file

if __name__ == "__main__":
    print(stitch_scenes(
        [
            "Aerial dawn shot over misty alpine peaks, 9:16 vertical",
            "Close-up trail runner lacing shoes on gravel path, golden light",
            "Wide shot reaching summit overlooking clouds, triumphant cinema frame",
        ],
        "Every great build starts before sunrise. Keep shipping one step at a time.",
    ))
