"""Price alternate edits without a key. Paid stages need a private key and explicit confirmation."""
import argparse
import csv
from decimal import Decimal
import io
import json
import os
from pathlib import Path
import re
from urllib import error, parse, request

CLIENT = "studio-cuts-python/1.0"
BASE = "https://genmagic.co/api/v1/"
SETTINGS = dict(model="google/veo-3.1-lite", duration=6, resolution="720p",
                aspect_ratio="9:16", generate_audio=False)
PRICE = "https://genmagic.co/pricing?utm_source=github&utm_medium=python&utm_campaign=studio-cuts-python"


class FixedHost(request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def api(endpoint, body=None, key=None, once=None):
    headers = {"Content-Type": "application/json", "X-GenMagic-Client": CLIENT}
    if key:
        headers["Authorization"] = "Bearer " + key
    if once:
        headers["Idempotency-Key"] = once
    req = request.Request(BASE + endpoint, None if body is None else json.dumps(body).encode(), headers)
    try:
        with request.build_opener(FixedHost()).open(req, timeout=90) as r:
            return json.load(r, parse_float=Decimal)
    except error.HTTPError as ex:
        raise RuntimeError(f"HTTP {ex.code}. Check the model, key, limits and balance before continuing.") from None
    except (OSError, ValueError):
        raise RuntimeError("No reliable response. Check your GenMagic jobs before retrying.") from None


def prepare(text):
    rows = list(csv.DictReader(io.StringIO(text.lstrip("\ufeff"))))
    if not 2 <= len(rows) <= 100:
        raise ValueError("Provide 2 to 100 shots with at least one opening and one shared shot.")
    shots, opens, shared = {}, [], []
    for row in rows:
        name, role, prompt = [(row.get(k) or "").strip() for k in ("shot", "role", "prompt")]
        if not re.fullmatch(r"[a-zA-Z0-9_-]{1,48}", name) or name in shots or not prompt or None in row:
            raise ValueError("Use unique short shot names, one role and a quoted prompt per row.")
        if role not in ("open", "shared"):
            raise ValueError("Set each role to open or shared.")
        shots[name] = prompt
        (opens if role == "open" else shared).append(name)
    if not opens or not shared or len(shared) > 11:
        raise ValueError("Use one or more openings and one to eleven shared shots.")
    return shots, [[op] + shared for op in opens]


def price(text):
    shots, edits = prepare(text)
    params = {k: v for k, v in SETTINGS.items() if k != "aspect_ratio"}
    params.update(generate_audio="false", count=len(shots))
    quote = api("estimate?" + parse.urlencode(params))
    if quote["model"] != SETTINGS["model"] or quote["count"] != len(shots) or quote["currency"] != "usd":
        raise RuntimeError("Unexpected estimate. Check current model availability.")
    for cut in edits:
        print(" + ".join(cut))
    slots = sum(map(len, edits))
    print(f"{slots} slots, {len(shots)} distinct shots. Each edit is {6 * len(edits[0])} seconds.")
    print(f"One opening: ${quote['per_call_cents']/100:.2f}. All distinct shots: ${quote['total_cents']/100:.2f}.")
    print("Planning only. No prompts sent. Check the signed-in quote before spending.")
    if len(shots) - 1 > 12:
        print("The remaining shots require a monthly plan. Reduce the list to use pay as you go.")


def job_id(value):
    if not isinstance(value, str) or not re.fullmatch(r"[A-Za-z0-9_-]{1,150}", value):
        raise ValueError("Expected a GenMagic job ID.")
    return value


def results(key, batch):
    b = api("batches/" + job_id(batch), key=key)
    print("Batch", batch, b["status"], b.get("counts", {}))
    if b["status"] != "completed" or not b.get("items"):
        raise RuntimeError("Wait or review the batch in GenMagic. Do not place a second order.")
    found = {}
    for item in b["items"]:
        name = item["custom_id"]
        if item["status"] != "completed" or not name or name in found:
            raise RuntimeError("Check failed or duplicate shots in this batch before continuing.")
        found[name] = job_id(item["video_id"])
    return found


def render(text, label, stage, key, pilot=None):
    shots, edits = prepare(text)
    first = edits[0][0]
    if stage == "pilot":
        if len(shots) - 1 > 12:
            print("The remaining batch needs a monthly plan. Check your limit before starting.")
        names = [first]
    elif stage == "rest" and pilot:
        if set(results(key, pilot)) != {first}:
            raise ValueError("Use the original pilot batch and shot list.")
        names = [s for s in shots if s != first]
    else:
        raise ValueError("Choose pilot or provide the completed pilot batch for rest.")
    payload = dict(SETTINGS, type="video", name="Studio cuts / " + label + " / " + stage,
                   items=[dict(custom_id=k, prompt=shots[k]) for k in names])
    q = api("batches", dict(payload, estimate_only=True), key)
    if (q.get("object") != "batch.estimate" or q.get("items") != len(names)
            or any(q.get(k) != v for k, v in SETTINGS.items())):
        raise RuntimeError("The quote does not match your settings. No order placed.")
    total = Decimal(str(q["estimated_total_cents"]))
    if not total.is_finite() or total <= 0:
        raise RuntimeError("No usable quote.")
    print("Shots:", ", ".join(names), "Estimated US cents:", total)
    if q.get("covered") is not True:
        print("No order placed. Check credit options at", PRICE)
        return
    print("This will spend GenMagic credit. Each new project ID is a new order.")
    phrase = f"render {label} {stage} {total}"
    if input(f"Type {phrase} to approve, or press Return to stop: ").strip() != phrase:
        print("Stopped without an order.")
        return
    order = api("batches", dict(payload, estimate_only=False, max_total_cents=float(total)),
                key, "studio-cuts-" + label + "-" + stage)
    print("Save this batch ID:", job_id(order["id"]))
    print("Review privately at https://genmagic.co/bulk-ai-video-generator?batch=" + order["id"])
    return order["id"]


def assemble(text, label, key, pilot, rest):
    shots, edits = prepare(text)
    first = results(key, pilot)
    others = results(key, rest)
    if set(first) != {edits[0][0]} or set(others) != set(shots) - set(first):
        raise RuntimeError("These batches do not match the shot list.")
    clips = {**first, **others}
    for cut in edits:
        joined = api("videos/join", {"videos": [clips[name] for name in cut]}, key,
                     "studio-cuts-" + label + "-join-" + cut[0])
        print(cut[0], "film ID:", job_id(joined["id"]))


def watch(key, film):
    film = job_id(film)
    result = api("videos/" + film, key=key)
    print(film, result["status"])
    if result["status"] == "completed":
        print(result["url"])
    elif result["status"] == "failed":
        print("Check the original clips before trying a new join.")


def run(text, stage="price", label="", pilot="", rest="", film="", key=None):
    if stage == "price":
        return price(text)
    if not key:
        raise ValueError("Set GENMAGIC_API_KEY in your own private environment.")
    if stage == "watch":
        return watch(key, film)
    if not re.fullmatch(r"[a-zA-Z0-9_-]{1,48}", label):
        raise ValueError("Choose a unique project ID using letters, numbers, underscores or hyphens.")
    if stage == "join":
        return assemble(text, label, key, pilot, rest)
    return render(text, label, stage, key, pilot)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(allow_abbrev=False)
    cli.add_argument("stage", nargs="?", choices=["price","pilot","rest","join","watch"], default="price")
    cli.add_argument("--csv", default=str(Path(__file__).with_name("shots.csv")))
    for arg in ("label", "pilot", "rest", "film"):
        cli.add_argument("--" + arg, default="")
    args = vars(cli.parse_args())
    try:
        run(Path(args.pop("csv")).read_text(encoding="utf-8"), **args, key=os.getenv("GENMAGIC_API_KEY"))
    except (ValueError, RuntimeError, OSError, KeyError, EOFError) as exc:
        cli.error(str(exc))
