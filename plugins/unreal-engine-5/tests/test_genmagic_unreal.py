import io
import json
import sys
import tempfile
import types
import unittest
from pathlib import Path

PYTHON_DIR = Path(__file__).resolve().parents[1] / "Content" / "Python"
sys.path.insert(0, str(PYTHON_DIR))

from genmagic_client import CLIENT_HEADER, GenMagicClient, GenMagicError
from genmagic_unreal import (
    estimate_sprint_manifest,
    import_into_unreal,
    load_sprint_manifest,
    run_sprint_manifest,
    sanitize_asset_name,
)


class _FakeResponse:
    def __init__(self, body: bytes, status: int = 200, headers: dict | None = None) -> None:
        self._body = body
        self.status = status
        self.headers = headers or {"Content-Type": "application/json"}

    def read(self) -> bytes:
        return self._body

    def __enter__(self):
        return self

    def __exit__(self, *args):
        return False


class GenMagicUnrealTests(unittest.TestCase):
    def test_sanitize_asset_name(self):
        self.assertEqual(sanitize_asset_name("T_Stone Wall #1!"), "T_Stone_Wall_1")
        self.assertEqual(sanitize_asset_name("42_hero"), "GM_42_hero")
        self.assertEqual(sanitize_asset_name("   "), "GM_Asset")

    def test_estimate_and_budget_cap_guard(self):
        seen_headers = []

        def fake_opener(req, timeout):
            seen_headers.append(dict(req.header_items()))
            body = json.loads(req.data.decode("utf-8"))
            cost = 22.5 if body["model"] == "meta/muse-video-2" else 6.0
            return _FakeResponse(json.dumps({"total_cents": cost}).encode("utf-8"))

        client = GenMagicClient(api_key="", opener=fake_opener)
        manifest = load_sprint_manifest(
            Path(__file__).resolve().parents[1] / "examples" / "game-art-sprint-manifest.json"
        )
        quote = estimate_sprint_manifest(client, manifest, max_cost_usd=5.0)
        self.assertEqual(len(quote.item_quotes), 5)
        self.assertTrue(quote.within_budget)
        self.assertAlmostEqual(quote.total_cents, 46.5, places=1)
        self.assertEqual(seen_headers[0]["X-genmagic-client"], CLIENT_HEADER)

        with self.assertRaises(GenMagicError) as ctx:
            run_sprint_manifest(client, manifest, Path(tempfile.gettempdir()), dry_run=True, max_cost_usd=0.10)
        self.assertEqual(ctx.exception.code, "budget_cap_exceeded")

    def test_import_into_unreal_mock(self):
        imported_tasks = []

        class FakeTask:
            def __init__(self):
                self.filename = ""
                self.destination_path = ""
                self.destination_name = ""
                self.replace_existing = False
                self.automated = False
                self.save = False
                self.imported_object_paths = ["/Game/GenMagic/Textures/T_Stone"]

        class FakeTools:
            def import_asset_tasks(self, tasks):
                imported_tasks.extend(tasks)

        fake_ue = types.SimpleNamespace(
            AssetImportTask=FakeTask,
            AssetToolsHelpers=types.SimpleNamespace(get_asset_tools=lambda: FakeTools()),
        )
        with tempfile.TemporaryDirectory() as tmp:
            sample = Path(tmp) / "stone.png"
            sample.write_bytes(b"\x89PNG\r\n\x1a\n")
            res = import_into_unreal(sample, "/Game/GenMagic/Textures", "T_Stone", unreal_module=fake_ue)
            self.assertEqual(res, "/Game/GenMagic/Textures/T_Stone")
            self.assertEqual(len(imported_tasks), 1)
            self.assertTrue(imported_tasks[0].automated)
            self.assertEqual(imported_tasks[0].destination_path, "/Game/GenMagic/Textures")

    def test_missing_key_raises_helpful_401(self):
        client = GenMagicClient(api_key="")
        with self.assertRaises(GenMagicError) as ctx:
            client.get_usage()
        self.assertEqual(ctx.exception.status, 401)
        self.assertIn("genmagic.co/get-api-key", str(ctx.exception))


if __name__ == "__main__":
    unittest.main()
