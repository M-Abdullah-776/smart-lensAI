import asyncio
import logging
import time
from typing import Optional, Union, List, Dict, Any
from app.config import settings
from app.utils.responses import SmartLensException

logger = logging.getLogger("smartlens.ai")

RETIRED_GEMINI_MODELS = {
    "gemini-1.5-flash",
    "gemini-1.5-flash-latest",
    "gemini-1.5-flash-001",
    "gemini-1.5-flash-002",
    "gemini-1.5-pro",
    "gemini-1.5-pro-latest",
    "gemini-1.5-pro-001",
    "gemini-1.5-pro-002",
    "gemini-1.0-pro",
    "gemini-pro",
    "gemini-pro-vision",
    "gemini-3.8-flash",
}

DEFAULT_GEMINI_CANDIDATES = [
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
    "gemini-flash-latest",
    "gemini-flash-lite-latest",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
]

EXCLUDED_MODEL_SUBSTRINGS = (
    "embedding",
    "embed",
    "aqa",
    "imagen",
    "veo",
    "tts",
    "audio",
    "live",
    "robotics",
    "computer-use",
    "image-generation",
    "image",
    "bisect",
    "learnlm",
    "gemma",
)


def _extract_gemini_text(data: Dict[str, Any]) -> str:
    """Extract text cleanly from Gemini generateContent response (handles multi-part & thinking parts)."""
    candidates_data = data.get("candidates", [])
    if not candidates_data:
        return ""
    content = candidates_data[0].get("content", {})
    parts = content.get("parts", [])
    non_thought_texts = [
        p["text"]
        for p in parts
        if isinstance(p, dict) and isinstance(p.get("text"), str) and not p.get("thought")
    ]
    if non_thought_texts:
        return "".join(non_thought_texts)
    fallback_texts = [
        p["text"]
        for p in parts
        if isinstance(p, dict) and isinstance(p.get("text"), str)
    ]
    return "".join(fallback_texts)


def _rank_discovered_model(name: str) -> tuple:
    """Prefer modern stable flash models over experimental/preview/pro variants."""
    lower = name.lower()
    is_exp_or_preview = ("exp" in lower) or ("preview" in lower)
    if "2.5-flash-lite" in lower:
        tier = 1
    elif "2.5-flash" in lower:
        tier = 0
    elif "flash-latest" in lower:
        tier = 2
    elif "flash-lite-latest" in lower:
        tier = 3
    elif "2.0-flash" in lower:
        tier = 4
    elif "flash" in lower:
        tier = 5
    elif "2.5-pro" in lower:
        tier = 6
    elif "pro" in lower:
        tier = 7
    else:
        tier = 8
    return (1 if is_exp_or_preview else 0, tier, lower)


class AIService:
    def __init__(self):
        self._cached_working_model: Optional[str] = None
        self._discovered_models: List[str] = []
        self._discovered_at: float = 0.0
        self._discovery_ttl_seconds: float = 600.0

    @property
    def provider(self) -> str:
        return (settings.AI_PROVIDER or "gemini").lower().strip()

    @property
    def api_key(self) -> str:
        return (settings.AI_API_KEY or "").strip()

    @property
    def model(self) -> str:
        return (settings.AI_MODEL or "gemini-2.5-flash").strip()

    async def generate(self, prompt: Union[str, List[Dict[str, Any]]], temperature: float = 0.3, max_tokens: int = 4096) -> str:
        """
        Unified provider-agnostic text and multimodal generation with exponential backoff retries.
        """
        if not self.api_key:
            raise SmartLensException(
                status_code=503,
                detail="AI service is not configured. Please add an AI_API_KEY (e.g. Gemini API Key) to the server environment."
            )

        max_retries = 3
        backoff = 1.5

        for attempt in range(max_retries):
            try:
                if self.provider == "gemini":
                    return await self._generate_gemini(prompt, temperature, max_tokens)
                elif self.provider == "openai":
                    return await self._generate_openai(prompt, temperature, max_tokens)
                elif self.provider == "anthropic":
                    return await self._generate_anthropic(prompt, temperature, max_tokens)
                else:
                    raise SmartLensException(
                        status_code=500,
                        detail=f"Unsupported AI provider '{self.provider}'. Use 'gemini', 'openai', or 'anthropic'."
                    )
            except SmartLensException:
                raise
            except Exception as e:
                logger.warning(f"AI generation attempt {attempt + 1} failed: {str(e)}")
                if attempt == max_retries - 1:
                    logger.error(f"AI generation failed after {max_retries} attempts: {str(e)}", exc_info=True)
                    error_msg = str(e)
                    if "API_KEY_INVALID" in error_msg or "API key not valid" in error_msg:
                        raise SmartLensException(status_code=502, detail="The configured AI API key is invalid. Please verify your Gemini API key.")
                    elif "ResourceExhausted" in error_msg or "429" in error_msg:
                        raise SmartLensException(status_code=429, detail="AI rate limit reached. Please wait a moment before trying again.")
                    else:
                        raise SmartLensException(
                            status_code=502,
                            detail=f"AI service error: {str(e)[:200]}"
                        )
                await asyncio.sleep(backoff ** (attempt + 1))

    async def _discover_gemini_models(self, client) -> List[str]:
        """
        Query Google's ListModels REST endpoint to dynamically discover models
        available for this API key that support generateContent.
        """
        now = time.monotonic()
        if self._discovered_models and (now - self._discovered_at) < self._discovery_ttl_seconds:
            return self._discovered_models

        url = f"https://generativelanguage.googleapis.com/v1beta/models?key={self.api_key}&pageSize=100"
        try:
            res = await client.get(url)
            if res.status_code != 200:
                logger.warning(f"ListModels returned HTTP {res.status_code}: {res.text[:200]}")
                return []

            models_data = res.json().get("models", [])
            discovered: List[str] = []
            for m in models_data:
                methods = m.get("supportedGenerationMethods", []) or []
                if "generateContent" not in methods:
                    continue
                raw_name = (m.get("name") or "").strip()
                clean_name = raw_name.replace("models/", "") if raw_name.startswith("models/") else raw_name
                lower = clean_name.lower()
                if not lower.startswith("gemini"):
                    continue
                if any(bad in lower for bad in EXCLUDED_MODEL_SUBSTRINGS):
                    continue
                discovered.append(clean_name)

            discovered.sort(key=_rank_discovered_model)
            self._discovered_models = discovered
            self._discovered_at = now
            if discovered:
                logger.info(f"Discovered Gemini generateContent models: {discovered[:8]}")
            return discovered
        except Exception as exc:
            logger.warning(f"Failed to query Gemini ListModels: {exc}")
            return []

    async def _call_gemini_model(self, client, model_candidate: str, payload: Dict[str, Any]):
        """Execute a single generateContent request with one fast retry on 503."""
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_candidate}:generateContent?key={self.api_key}"
        res = await client.post(url, json=payload, headers={"Content-Type": "application/json"})

        if res.status_code == 200:
            return 200, _extract_gemini_text(res.json()), ""

        if res.status_code == 503:
            logger.warning(f"Gemini model {model_candidate} reported high demand (503), retrying in 1.5s...")
            await asyncio.sleep(1.5)
            retry_res = await client.post(url, json=payload, headers={"Content-Type": "application/json"})
            if retry_res.status_code == 200:
                return 200, _extract_gemini_text(retry_res.json()), ""
            res = retry_res

        try:
            err_msg = res.json().get("error", {}).get("message", res.text)
        except Exception:
            err_msg = res.text
        return res.status_code, "", err_msg

    async def _generate_gemini(self, prompt: Union[str, List[Dict[str, Any]]], temperature: float, max_tokens: int) -> str:
        """
        Direct REST client for Google Generative Language API with automatic
        retired-model filtering and dynamic ListModels fallback discovery.
        """
        import httpx

        configured_model = (self.model or "gemini-2.5-flash").strip()
        if configured_model.startswith("models/"):
            configured_model = configured_model.replace("models/", "")

        if isinstance(prompt, list):
            parts = prompt
        else:
            parts = [{"text": str(prompt)}]

        payload = {
            "contents": [
                {
                    "parts": parts
                }
            ],
            "generationConfig": {
                "temperature": temperature,
                "maxOutputTokens": max_tokens
            }
        }

        initial_candidates: List[str] = []
        if self._cached_working_model and self._cached_working_model not in RETIRED_GEMINI_MODELS:
            initial_candidates.append(self._cached_working_model)
        if configured_model and configured_model not in RETIRED_GEMINI_MODELS:
            initial_candidates.append(configured_model)
        initial_candidates.extend(DEFAULT_GEMINI_CANDIDATES)

        seen = set()
        queue: List[str] = []
        for c in initial_candidates:
            if c and c not in seen:
                seen.add(c)
                queue.append(c)

        last_non_404_error = ""
        last_error = ""
        hit_quota = False
        discovery_attempted = False

        async with httpx.AsyncClient(timeout=45.0) as client:
            idx = 0
            while idx < len(queue):
                model_candidate = queue[idx]
                idx += 1
                try:
                    status_code, text, err_msg = await self._call_gemini_model(client, model_candidate, payload)

                    if status_code == 200:
                        self._cached_working_model = model_candidate
                        return text

                    last_error = err_msg
                    if status_code != 404 and err_msg:
                        last_non_404_error = err_msg

                    if status_code == 429:
                        hit_quota = True
                        logger.warning(f"Gemini model {model_candidate} exceeded quota (429), trying next candidate...")
                    elif status_code in (400, 401, 403) and (
                        "API_KEY_INVALID" in err_msg
                        or "API key not valid" in err_msg
                        or "API key expired" in err_msg
                        or "API_KEY_EXPIRED" in err_msg
                    ):
                        raise SmartLensException(
                            401,
                            "Invalid or expired Gemini API Key. Please update AI_API_KEY in Render environment settings."
                        )
                    elif status_code == 404:
                        logger.warning(f"Gemini model {model_candidate} returned 404, trying next candidate...")
                        if self._cached_working_model == model_candidate:
                            self._cached_working_model = None
                    else:
                        logger.warning(f"Gemini API returned {status_code} for {model_candidate}: {err_msg[:200]}")

                except SmartLensException:
                    raise
                except httpx.TimeoutException:
                    logger.warning(f"Timeout calling Gemini {model_candidate}")
                    last_non_404_error = f"Request timed out while calling {model_candidate}."
                except Exception as exc:
                    logger.warning(f"Error calling {model_candidate}: {exc}")
                    last_non_404_error = str(exc)

                # If static candidates are exhausted, dynamically discover live models via ListModels
                if idx >= len(queue) and not discovery_attempted:
                    discovery_attempted = True
                    discovered = await self._discover_gemini_models(client)
                    for m in discovered[:10]:
                        if m not in seen:
                            seen.add(m)
                            queue.append(m)

        if hit_quota:
            raise SmartLensException(
                429,
                "AI Quota Exceeded: Your Gemini API key has exceeded its quota limits across available models. Please create a new free API key at https://aistudio.google.com/app/apikey"
            )

        best_error = last_non_404_error or last_error
        raise SmartLensException(
            502,
            f"Gemini AI error: {best_error[:250] if best_error else 'Unable to generate content with current API key. Please check your key at https://aistudio.google.com/app/apikey'}"
        )

    async def _generate_openai(self, prompt: Union[str, List[Dict[str, Any]]], temperature: float, max_tokens: int) -> str:
        from openai import AsyncOpenAI
        client = AsyncOpenAI(api_key=self.api_key)
        model_name = self.model if self.model else "gpt-4o-mini"
        content = prompt if isinstance(prompt, str) else " ".join([p.get("text", "") for p in prompt if isinstance(p, dict) and "text" in p])
        response = await client.chat.completions.create(
            model=model_name,
            messages=[{"role": "user", "content": content}],
            temperature=temperature,
            max_tokens=max_tokens,
        )
        return response.choices[0].message.content or ""

    async def _generate_anthropic(self, prompt: Union[str, List[Dict[str, Any]]], temperature: float, max_tokens: int) -> str:
        from anthropic import AsyncAnthropic
        client = AsyncAnthropic(api_key=self.api_key)
        model_name = self.model if self.model else "claude-3-5-sonnet-20240620"
        content = prompt if isinstance(prompt, str) else " ".join([p.get("text", "") for p in prompt if isinstance(p, dict) and "text" in p])
        response = await client.messages.create(
            model=model_name,
            messages=[{"role": "user", "content": content}],
            temperature=temperature,
            max_tokens=max_tokens,
        )
        return response.content[0].text or ""


ai_service = AIService()
