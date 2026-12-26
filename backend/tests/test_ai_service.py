import asyncio
from unittest.mock import patch
import httpx

from app.services.ai_service import AIService, _extract_gemini_text
from app.config import settings


def test_extract_gemini_text_skips_thought_parts():
    data = {
        "candidates": [
            {
                "content": {
                    "parts": [
                        {"text": "internal reasoning", "thought": True},
                        {"text": "Final answer "},
                        {"text": "here."},
                    ]
                }
            }
        ]
    }
    assert _extract_gemini_text(data) == "Final answer here."


def test_gemini_skips_retired_model_and_discovers_via_list_models():
    svc = AIService()
    called_urls = []

    class FakeResponse:
        def __init__(self, status_code, payload):
            self.status_code = status_code
            self._payload = payload
            self.text = str(payload)

        def json(self):
            return self._payload

    class FakeAsyncClient:
        def __init__(self, *args, **kwargs):
            pass

        async def __aenter__(self):
            return self

        async def __aexit__(self, *args):
            return False

        async def post(self, url, json=None, headers=None):
            called_urls.append(("POST", url))
            if "gemini-2.5-flash-discovered" in url:
                return FakeResponse(
                    200,
                    {"candidates": [{"content": {"parts": [{"text": "Hello from discovered model!"}]}}]},
                )
            return FakeResponse(404, {"error": {"message": "Model not found"}})

        async def get(self, url):
            called_urls.append(("GET", url))
            return FakeResponse(
                200,
                {
                    "models": [
                        {"name": "models/text-embedding-004", "supportedGenerationMethods": ["embedContent"]},
                        {"name": "models/gemini-2.5-flash-discovered", "supportedGenerationMethods": ["generateContent"]},
                    ]
                },
            )

    with patch.object(settings, "AI_PROVIDER", "gemini"), \
         patch.object(settings, "AI_API_KEY", "test-key"), \
         patch.object(settings, "AI_MODEL", "gemini-1.5-flash"), \
         patch.object(httpx, "AsyncClient", FakeAsyncClient):
        result = asyncio.run(svc.generate("Say hi"))

    assert result == "Hello from discovered model!"
    assert svc._cached_working_model == "gemini-2.5-flash-discovered"
    assert not any("gemini-1.5-flash" in u for _, u in called_urls)
    assert any(m == "GET" and "/v1beta/models?" in u for m, u in called_urls)
