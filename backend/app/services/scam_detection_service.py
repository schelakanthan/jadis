"""Heuristic + AI scam detection. Always returns risk and explanation."""
import json
import logging

from app.agents.housing.agent import AIProviderError, _build_gemini_client
from app.core.config import get_settings

logger = logging.getLogger(__name__)

HIGH_RISK_PHRASES = [
    "pay before viewing",
    "western union",
    "moneygram",
    "wire transfer only",
    "i am abroad",
    "keys by mail",
    "send deposit to reserve",
    "bitcoin",
    "crypto",
]
MEDIUM_RISK_PHRASES = [
    "urgent",
    "act fast",
    "no viewing",
    "no visits",
    "only today",
]


def analyse(text: str) -> dict:
    lowered = text.lower()
    signals = []
    for p in HIGH_RISK_PHRASES:
        if p in lowered:
            signals.append(f"High-risk phrase: '{p}'")
    for p in MEDIUM_RISK_PHRASES:
        if p in lowered:
            signals.append(f"Caution phrase: '{p}'")

    risk = "High" if any("High-risk" in s for s in signals) else (
        "Medium" if signals else "Low"
    )

    # Try Gemini for a richer explanation.
    explanation = ""
    next_steps = []
    try:
        client = _build_gemini_client()
        settings = get_settings()
        prompt = (
            "You are a rental-scam advisor for Germany. Analyse the advertisement below. "
            "Return ONLY JSON with keys: risk (Low|Medium|High|Unknown), "
            "signals (list of short strings), explanation (2-3 sentences), "
            "next_steps (list of short strings). Do not accuse anyone of a crime; "
            "describe warning signs only.\n\nADVERTISEMENT:\n" + text
        )
        response = client.models.generate_content(
            model=settings.gemini_model,
            contents=prompt,
        )
        raw = (response.text or "").strip()
        if raw.startswith("```"):
            raw = raw.strip("`")
            if raw.startswith("json"):
                raw = raw[4:]
        data = json.loads(raw)
        risk = data.get("risk", risk)
        signals = data.get("signals", signals)
        explanation = data.get("explanation", "")
        next_steps = data.get("next_steps", [])
    except AIProviderError:
        explanation = (
            "AI explanation is unavailable because GEMINI_API_KEY is not configured. "
            "The risk level above is based on local heuristics."
        )
        next_steps = [
            "Never pay anything before viewing the property.",
            "Verify the landlord's identity through the property manager or a trusted contact.",
            "Search the listing text online — the same advert may be reported elsewhere.",
        ]
    except Exception as exc:
        logger.exception("Scam detection failed")
        explanation = f"AI explanation failed: {exc}"
        next_steps = ["Proceed with caution and verify independently."]

    return {
        "risk": risk,
        "signals": signals,
        "explanation": explanation,
        "next_steps": next_steps,
    }