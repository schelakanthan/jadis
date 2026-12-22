"""Generate German landlord messages. Uses Gemini; fails clearly if not configured."""
import json
import logging

from app.agents.housing.agent import AIProviderError, _build_gemini_client
from app.core.config import get_settings

logger = logging.getLogger(__name__)

TEMPLATES = {
    "initial_enquiry": {
        "subject": "Anfrage zur Wohnung",
        "de": (
            "Sehr geehrte Damen und Herren,\n\n"
            "ich interessiere mich sehr für Ihre Wohnung. Ich bin zuverlässig, "
            "habe alle erforderlichen Unterlagen vorbereitet und würde mich über "
            "einen Besichtigungstermin freuen.\n\n"
            "Mit freundlichen Grüßen"
        ),
        "en": (
            "Dear Sir or Madam,\n\n"
            "I am very interested in your apartment. I am reliable, have all the "
            "required documents ready, and would be glad to arrange a viewing.\n\n"
            "Kind regards"
        ),
    },
    "viewing_request": {
        "subject": "Terminanfrage für eine Besichtigung",
        "de": (
            "Sehr geehrte Damen und Herren,\n\n"
            "wäre es möglich, die Wohnung zeitnah zu besichtigen? Ich bin flexibel "
            "und kann mich an Ihren Zeitplan anpassen.\n\n"
            "Mit freundlichen Grüßen"
        ),
        "en": (
            "Dear Sir or Madam,\n\n"
            "Would it be possible to view the apartment soon? I am flexible and can "
            "adapt to your schedule.\n\n"
            "Kind regards"
        ),
    },
    "follow_up": {
        "subject": "Nachfrage zu meiner Anfrage",
        "de": (
            "Sehr geehrte Damen und Herren,\n\n"
            "ich wollte kurz nachfragen, ob meine Anfrage bei Ihnen eingegangen ist. "
            "Über eine kurze Rückmeldung würde ich mich sehr freuen.\n\n"
            "Mit freundlichen Grüßen"
        ),
        "en": (
            "Dear Sir or Madam,\n\n"
            "I wanted to check whether my enquiry reached you. I would very much "
            "appreciate a short reply.\n\n"
            "Kind regards"
        ),
    },
}


def generate_message(message_type: str, notes: str | None = None) -> dict:
    """Return subject_de, message_de, message_en. Uses a template for known
    types and falls back to Gemini for custom notes."""
    base = TEMPLATES.get(message_type)
    if base and not notes:
        return {
            "subject_de": base["subject"],
            "message_de": base["de"],
            "message_en": base["en"],
        }

    # Use Gemini to incorporate the user's notes.
    try:
        client = _build_gemini_client()
        settings = get_settings()
        prompt = (
            "Write a polite German message to a landlord. Return ONLY JSON with "
            'keys "subject_de", "message_de", "message_en". '
            f"Message type: {message_type}. Extra notes: {notes or 'none'}."
        )
        response = client.models.generate_content(
            model=settings.gemini_model,
            contents=prompt,
        )
        text = (response.text or "").strip()
        # Strip code fences if present
        if text.startswith("```"):
            text = text.strip("`")
            if text.startswith("json"):
                text = text[4:]
        data = json.loads(text)
        return {
            "subject_de": data.get("subject_de", base["subject"] if base else "Anfrage"),
            "message_de": data.get("message_de", base["de"] if base else ""),
            "message_en": data.get("message_en", base["en"] if base else ""),
        }
    except AIProviderError:
        if base:
            return {
                "subject_de": base["subject"],
                "message_de": base["de"],
                "message_en": base["en"],
            }
        raise
    except Exception as exc:
        logger.exception("Landlord message generation failed")
        if base:
            return {
                "subject_de": base["subject"],
                "message_de": base["de"],
                "message_en": base["en"],
            }
        raise AIProviderError(f"Message generation failed: {exc}") from exc