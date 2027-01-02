"""
GenMagic Python client for Unreal Engine 5 (pure stdlib, zero external dependencies).

Works identically inside Unreal Engine 5.3-5.6's embedded Python interpreter
(PythonScriptPlugin) and from any standalone Python 3.9+ terminal for CI or
batch sprint dry-runs.

Base API: https://genmagic.co/api/v1
Get a key: https://genmagic.co/get-api-key?utm_source=unreal-editor
Docs & pricing: https://genmagic.co/unreal
"""

from __future__ import annotations

import base64
import json
import os
import time
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Callable, Dict, List, Optional

VERSION = "1.0.0"
CLIENT_HEADER = f"unreal-editor/{VERSION}"
DEFAULT_BASE_URL = "https://genmagic.co/api/v1"
KEY_URL = "https://genmagic.co/get-api-key?utm_source=unreal-editor&utm_medium=plugin&utm_campaign=unreal-engine-5"
PRICING_URL = "https://genmagic.co/unreal?utm_source=unreal-editor#packs"


class GenMagicError(RuntimeError):
    """Raised when the GenMagic API returns an error or a local spend cap is exceeded."""

    def __init__(
        self,
        message: str,
        status: int = 0,
        code: Optional[str] = None,
        top_up_url: Optional[str] = None,
        payload: Optional[Dict[str, Any]] = None,
    ) -> None:
        super().__init__(message)
        self.status = status
        self.code = code
        self.top_up_url = top_up_url
        self.payload = payload or {}


@dataclass(frozen=True)
class GeneratedFile:
    kind: str
    model: str
    local_path: Path
    content_type: str
    cost_cents: Optional[float] = None
    remote_url: Optional[str] = None
    job_id: Optional[str] = None


def _read_api_key(explicit: Optional[str] = None) -> str:
    key = (explicit or os.environ.get("GENMAGIC_API_KEY") or "").strip()
    return key


class GenMagicClient:
    """Zero-dependency HTTP client for GenMagic's multimodal REST API."""

    def __init__(
        self,
        api_key: Optional[str] = None,
        base_url: str = DEFAULT_BASE_URL,
        timeout: int = 120,
        opener: Optional[Callable[[urllib.request.Request, int], Any]] = None,
    ) -> None:
        self.api_key = _read_api_key(api_key)
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout
        self._opener = opener

    def _headers(self, auth_required: bool = True, content_type: Optional[str] = "application/json") -> Dict[str, str]:
        headers = {
            "User-Agent": f"GenMagicUnreal/{VERSION}",
            "X-GenMagic-Client": CLIENT_HEADER,
            "Accept": "application/json",
        }
        if content_type:
            headers["Content-Type"] = content_type
        if auth_required:
            if not self.api_key:
                raise GenMagicError(
                    f"GENMAGIC_API_KEY is not set. Create a pay-as-you-go API key at {KEY_URL}",
                    status=401,
                    code="missing_api_key",
                    top_up_url=KEY_URL,
                )
            headers["Authorization"] = f"Bearer {self.api_key}"
        elif self.api_key:
            headers["Authorization"] = f"Bearer {self.api_key}"
        return headers

    def _request_raw(
        self,
        method: str,
        path: str,
        body: Optional[Dict[str, Any]] = None,
        auth_required: bool = True,
        extra_headers: Optional[Dict[str, str]] = None,
    ) -> tuple[int, Dict[str, str], bytes]:
        url = path if path.startswith("http") else f"{self.base_url}{path}"
        data = json.dumps(body).encode("utf-8") if body is not None else None
        headers = self._headers(auth_required=auth_required, content_type="application/json" if body is not None else None)
        if extra_headers:
            headers.update(extra_headers)
        req = urllib.request.Request(url, data=data, headers=headers, method=method)
        try:
            if self._opener is not None:
                resp = self._opener(req, self.timeout)
            else:
                resp = urllib.request.urlopen(req, timeout=self.timeout)
            with resp:
                raw = resp.read()
                resp_headers = {k.lower(): v for k, v in resp.headers.items()}
                return int(getattr(resp, "status", 200)), resp_headers, raw
        except urllib.error.HTTPError as err:
            raw = err.read() if hasattr(err, "read") else b""
            parsed: Dict[str, Any] = {}
            try:
                parsed = json.loads(raw.decode("utf-8", errors="replace"))
            except Exception:
                parsed = {}
            err_obj = parsed.get("error") if isinstance(parsed.get("error"), dict) else {}
            msg = (
                err_obj.get("message")
                or (parsed.get("error") if isinstance(parsed.get("error"), str) else None)
                or parsed.get("message")
                or f"GenMagic API HTTP {err.code}"
            )
            code = err_obj.get("code") or parsed.get("code")
            top_up = (
                err_obj.get("top_up_url")
                or parsed.get("top_up_url")
                or parsed.get("pay_url")
                or (PRICING_URL if err.code == 402 else None)
            )
            if err.code == 402 and top_up and top_up not in str(msg):
                msg = f"{msg} Top up credit (from $5, no subscription): {top_up}"
            raise GenMagicError(str(msg), status=int(err.code), code=code, top_up_url=top_up, payload=parsed) from err
        except urllib.error.URLError as err:
            raise GenMagicError(f"Network error contacting GenMagic API: {err.reason}", status=0, code="network_error") from err

    def _request_json(
        self,
        method: str,
        path: str,
        body: Optional[Dict[str, Any]] = None,
        auth_required: bool = True,
        extra_headers: Optional[Dict[str, str]] = None,
    ) -> tuple[Dict[str, Any], Dict[str, str]]:
        _, headers, raw = self._request_raw(method, path, body=body, auth_required=auth_required, extra_headers=extra_headers)
        try:
            payload = json.loads(raw.decode("utf-8"))
        except Exception as exc:
            raise GenMagicError(f"Invalid JSON from GenMagic API on {path}: {exc}") from exc
        return payload, headers

    def list_models(self, kind: Optional[str] = None) -> List[Dict[str, Any]]:
        """List live served models and per-unit prices (no key required)."""
        query = f"?type={urllib.parse.quote(kind)}" if kind else ""
        payload, _ = self._request_json("GET", f"/models{query}", auth_required=False)
        data = payload.get("data")
        return data if isinstance(data, list) else []

    def estimate_cost(
        self,
        model: str,
        count: int = 1,
        duration: Optional[int] = None,
        resolution: Optional[str] = None,
        generate_audio: Optional[bool] = None,
        max_cost_cents: Optional[int] = None,
    ) -> Dict[str, Any]:
        """Quote exact cost before spending ($0 charged, works with or without an API key)."""
        body: Dict[str, Any] = {"model": model, "count": max(1, int(count))}
        if duration is not None:
            body["duration"] = int(duration)
        if resolution:
            body["resolution"] = resolution
        if generate_audio is not None:
            body["generate_audio"] = bool(generate_audio)
        if max_cost_cents is not None:
            body["max_cost_cents"] = int(max_cost_cents)
        payload, _ = self._request_json("POST", "/estimate", body=body, auth_required=False)
        return payload

    def get_usage(self) -> Dict[str, Any]:
        """Check live balance, 30-day spend, rate-limit tier, and Auto Top-Up status."""
        payload, _ = self._request_json("GET", "/usage", auth_required=True)
        return payload

    def download_url(self, url: str, dest: Path) -> Path:
        dest.parent.mkdir(parents=True, exist_ok=True)
        req = urllib.request.Request(url, headers={"User-Agent": f"GenMagicUnreal/{VERSION}"})
        if self._opener is not None:
            resp = self._opener(req, self.timeout)
        else:
            resp = urllib.request.urlopen(req, timeout=self.timeout)
        with resp:
            dest.write_bytes(resp.read())
        return dest

    def generate_image(
        self,
        prompt: str,
        output_path: Path,
        model: str = "google/gemini-nano-banana-3",
        aspect_ratio: str = "1:1",
        max_cost_cents: Optional[int] = None,
        idempotency_key: Optional[str] = None,
    ) -> GeneratedFile:
        """Generate a texture, concept art frame, skybox concept, or sprite sheet."""
        body: Dict[str, Any] = {
            "model": model,
            "prompt": prompt,
            "aspect_ratio": aspect_ratio,
        }
        if max_cost_cents is not None:
            body["max_cost_cents"] = int(max_cost_cents)
        extra = {"Idempotency-Key": idempotency_key} if idempotency_key else None
        payload, headers = self._request_json("POST", "/images/generations", body=body, auth_required=True, extra_headers=extra)
        items = payload.get("data") or []
        if not items:
            raise GenMagicError("Image generation returned no output.", payload=payload)
        first = items[0]
        output_path.parent.mkdir(parents=True, exist_ok=True)
        remote_url = first.get("url")
        if first.get("b64_json"):
            output_path.write_bytes(base64.b64decode(first["b64_json"]))
        elif remote_url:
            self.download_url(remote_url, output_path)
        else:
            raise GenMagicError("Image response contained neither url nor b64_json.", payload=payload)
        cost = _parse_float(headers.get("x-cost-cents"))
        return GeneratedFile(
            kind="image",
            model=model,
            local_path=output_path,
            content_type="image/png",
            cost_cents=cost,
            remote_url=remote_url,
        )

    def generate_speech(
        self,
        text: str,
        output_path: Path,
        model: str = "openai/gpt-audio-mini",
        voice: str = "alloy",
        response_format: str = "mp3",
    ) -> GeneratedFile:
        """Generate NPC dialogue or narration audio."""
        body = {
            "model": model,
            "input": text,
            "voice": voice,
            "response_format": response_format,
        }
        _, headers, raw = self._request_raw("POST", "/audio/speech", body=body, auth_required=True)
        output_path.parent.mkdir(parents=True, exist_ok=True)
        output_path.write_bytes(raw)
        return GeneratedFile(
            kind="speech",
            model=model,
            local_path=output_path,
            content_type=headers.get("content-type", "audio/mpeg"),
            cost_cents=_parse_float(headers.get("x-cost-cents")),
            remote_url=headers.get("x-media-url"),
        )

    def generate_music(
        self,
        prompt: str,
        output_path: Path,
        model: str = "google/lyria-4",
        instrumental: bool = True,
    ) -> GeneratedFile:
        """Generate ambient or boss soundtrack cues."""
        body: Dict[str, Any] = {
            "model": model,
            "prompt": prompt,
            "instrumental": bool(instrumental),
        }
        _, headers, raw = self._request_raw("POST", "/audio/music", body=body, auth_required=True)
        output_path.parent.mkdir(parents=True, exist_ok=True)
        if headers.get("content-type", "").startswith("application/json"):
            payload = json.loads(raw.decode("utf-8"))
            url = payload.get("url") or (payload.get("data", [{}])[0].get("url") if isinstance(payload.get("data"), list) else None)
            if not url:
                raise GenMagicError("Music endpoint returned JSON without a media URL.", payload=payload)
            self.download_url(url, output_path)
            remote_url = url
        else:
            output_path.write_bytes(raw)
            remote_url = headers.get("x-media-url")
        return GeneratedFile(
            kind="music",
            model=model,
            local_path=output_path,
            content_type=headers.get("content-type", "audio/mpeg"),
            cost_cents=_parse_float(headers.get("x-cost-cents")),
            remote_url=remote_url,
        )

    def create_video(
        self,
        prompt: str,
        model: str = "meta/muse-video-2",
        duration: int = 5,
        resolution: str = "720p",
        aspect_ratio: str = "16:9",
        generate_audio: bool = False,
        max_cost_cents: Optional[int] = None,
    ) -> Dict[str, Any]:
        """Start an asynchronous Sequencer cutscene or trailer previs video job."""
        body: Dict[str, Any] = {
            "model": model,
            "prompt": prompt,
            "duration": int(duration),
            "resolution": resolution,
            "aspect_ratio": aspect_ratio,
            "generate_audio": bool(generate_audio),
        }
        if max_cost_cents is not None:
            body["max_cost_cents"] = int(max_cost_cents)
        payload, _ = self._request_json("POST", "/videos", body=body, auth_required=True)
        return payload

    def poll_video(
        self,
        video_id: str,
        output_path: Path,
        poll_interval: float = 5.0,
        max_wait_seconds: float = 420.0,
    ) -> GeneratedFile:
        """Poll a video job until completion and save the MP4 locally."""
        deadline = time.monotonic() + max_wait_seconds
        while True:
            payload, _ = self._request_json("GET", f"/videos/{urllib.parse.quote(video_id)}", auth_required=True)
            status = str(payload.get("status") or "").lower()
            if status in ("completed", "succeeded"):
                url = payload.get("url") or payload.get("video_url")
                if not url:
                    raise GenMagicError("Completed video job had no downloadable URL.", payload=payload)
                self.download_url(url, output_path)
                return GeneratedFile(
                    kind="video",
                    model=str(payload.get("model") or ""),
                    local_path=output_path,
                    content_type="video/mp4",
                    cost_cents=_parse_float(payload.get("cost_cents")),
                    remote_url=url,
                    job_id=video_id,
                )
            if status in ("failed", "cancelled", "error"):
                raise GenMagicError(
                    str(payload.get("error") or f"Video job {video_id} failed."),
                    status=502,
                    code="video_failed",
                    payload=payload,
                )
            if time.monotonic() >= deadline:
                raise GenMagicError(f"Timed out waiting for video job {video_id}.", code="timeout", payload=payload)
            time.sleep(poll_interval)

    def create_batch(
        self,
        items: List[Dict[str, Any]],
        estimate_only: bool = True,
        max_total_cents: Optional[int] = None,
        webhook_url: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Quote ($0 with estimate_only=True) or launch a spend-capped multi-asset batch."""
        body: Dict[str, Any] = {
            "items": items,
            "estimate_only": bool(estimate_only),
        }
        if max_total_cents is not None:
            body["max_total_cents"] = int(max_total_cents)
        if webhook_url:
            body["webhook_url"] = webhook_url
        payload, _ = self._request_json("POST", "/batches", body=body, auth_required=True)
        return payload


def _parse_float(val: Any) -> Optional[float]:
    if val is None:
        return None
    try:
        return float(val)
    except (TypeError, ValueError):
        return None
