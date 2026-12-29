"""One ad, a version for every presenter or product.

Without a command it only prices your list: no key, nothing sent but the length. `make` needs a private key and asks
before it spends. Uses the Python standard library.
"""
import argparse
import csv
import hashlib
import json
import os
from pathlib import Path
import re
import time
from urllib import error, parse, request

BASE = "https://genmagic.co/api/v1/"
MODEL = "bytedance/seedance-2.6-flash-edit"
CLIENT = "ad-versions-python/1.0"
STATE = Path("versions.json")


def api(path, body=None, key=None, once=None):
    headers = {"Content-Type": "application/json", "X-GenMagic-Client": CLIENT, "User-Agent": CLIENT}
    if key:
        headers["Authorization"] = "Bearer " + key
    if once:
        headers["Idempotency-Key"] = once
    req = request.Request(BASE + path, None if body is None else json.dumps(body).encode(), headers)
    try:
        with request.urlopen(req, timeout=180) as answer:
            return json.load(answer)
    except error.HTTPError as ex:
        try:
            problem = json.load(ex)["error"]
            why = problem["message"] if isinstance(problem, dict) else str(problem)
        except (ValueError, KeyError, TypeError):
            why = "no reason given"
        return {"refused": f"{why} (HTTP {ex.code})"}


def read_list(file):
    rows = list(csv.DictReader(Path(file).read_text(encoding="utf-8-sig").splitlines()))
    seen = set()
    for row in rows:
        name, picture, change = [(row.get(k) or "").strip() for k in ("name", "picture", "change")]
        if not re.fullmatch(r"[A-Za-z0-9_-]{1,48}", name) or name in seen:
            raise SystemExit("Give every line its own short name: letters, numbers, - and _.")
        if not picture.startswith("https://") or not change:
            raise SystemExit(f"The line {name} needs an https picture link and what to replace.")
        seen.add(name)
        row.update(name=name, picture=picture, change=change)
    if not rows:
        raise SystemExit("The list is empty.")
    return rows


def price(rows, seconds):
    if not 4 <= seconds <= 30:
        raise SystemExit("The ad must be 4 to 30 seconds long.")
    quote = api("estimate?" + parse.urlencode({"model": MODEL, "duration": seconds, "resolution": "720p", "count": len(rows)}))
    if "total_cents" not in quote:
        raise SystemExit("No price: " + quote.get("refused", "try again later"))
    print(f"{len(rows)} version(s) of a {seconds}-second ad: ${quote['per_call_usd']:.2f} each, ${quote['total_usd']:.2f} together.")
    return quote["per_call_cents"], quote["total_usd"]


def make(rows, ad, seconds, key):
    each, total = price(rows, seconds)
    phrase = f"make {len(rows)}"
    if input(f"Type {phrase} to spend up to ${total:.2f} of your credit, or press Return to stop: ").strip() != phrase:
        print("Stopped. Nothing was spent.")
        return
    jobs = json.loads(STATE.read_text()) if STATE.exists() else {}
    started = []
    for row in rows:
        # The same ad, picture and sentence give the same request id, so running this again within 24 hours does not pay twice.
        once = "ad-version-" + hashlib.sha256("|".join([ad, row["picture"], row["change"]]).encode()).hexdigest()[:32]
        job = api("videos", {
            "model": MODEL, "video": ad, "references": [row["picture"]], "prompt": row["change"],
            "max_cost_cents": round(each + 1, 2),
        }, key, once)
        if job.get("id"):
            jobs[row["name"]] = job["id"]
            STATE.write_text(json.dumps(jobs, indent=2))
            started.append(row["name"])
            print(row["name"], "started")
        else:
            print(row["name"], "not made, nothing charged:", job.get("refused", "no answer"))
    if started:
        collect(key, started)


def collect(key, names=None):
    if not STATE.exists():
        raise SystemExit("Nothing was started from this folder yet.")
    jobs = json.loads(STATE.read_text())
    waiting = {name: jobs[name] for name in (names if names is not None else jobs)}
    out = Path("versions")
    out.mkdir(exist_ok=True)
    until = time.monotonic() + 30 * 60
    while waiting and time.monotonic() < until:
        for name, job in list(waiting.items()):
            clip = api("videos/" + parse.quote(job, safe=""), key=key)
            if clip.get("status") == "completed":
                with request.urlopen(request.Request(clip["url"], headers={"User-Agent": CLIENT}), timeout=300) as film:
                    (out / f"{name}.mp4").write_bytes(film.read())
                print(f"{name}: versions/{name}.mp4, ${(clip.get('cost_cents') or 0) / 100:.2f}")
                del waiting[name]
            elif clip.get("status") == "failed":
                print(f"{name}: failed, nothing charged")
                del waiting[name]
        if waiting:
            time.sleep(15)
    if waiting:
        print("Still being made:", ", ".join(waiting), "- run `python3 versions.py collect` later.")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    cli.add_argument("step", nargs="?", default="price", choices=["price", "make", "collect"])
    cli.add_argument("--list", default="versions.csv", help="CSV with the columns name, picture, change")
    cli.add_argument("--ad", help="public https link to your ad (MP4, MOV or WebM)")
    cli.add_argument("--seconds", type=int, default=6, help="how long the ad is")
    args = cli.parse_args()
    secret = os.environ.get("GENMAGIC_API_KEY")
    if args.step == "price":
        price(read_list(args.list), args.seconds)
    elif not secret:
        raise SystemExit("Set GENMAGIC_API_KEY in your own environment first.")
    elif args.step == "collect":
        collect(secret)
    elif not (args.ad or "").startswith("https://"):
        raise SystemExit("Give the public https link to your ad with --ad.")
    else:
        make(read_list(args.list), args.ad, args.seconds, secret)
