"""Housing Agent — orchestrates Gemini + tools for a chat turn.

Provider abstraction lives in `_provider.py`. Swap the provider without
touching the agent logic.
"""
import json
import logging
from typing import Any, Dict, List, Optional, Tuple

from app.agents.housing.prompts import SYSTEM_PROMPT
from app.agents.housing.tools import TOOL_REGISTRY
from app.core.config import get_settings
from app.database import housing_repository as repo

logger = logging.getLogger(__name__)


class AIProviderError(RuntimeError):
    """Raised when the AI provider is not configured or returns an error."""


def _build_gemini_client():
    settings = get_settings()
    if not settings.gemini_api_key:
        raise AIProviderError(
            "GEMINI_API_KEY is not configured. Add it to backend/.env and restart."
        )
    try:
        from google import genai  # type: ignore
        return genai.Client(api_key=settings.gemini_api_key)
    except ImportError as exc:
        raise AIProviderError(
            "google-genai is not installed. Run: pip install google-genai"
        ) from exc
    except Exception as exc:
        raise AIProviderError(f"Could not initialise Gemini client: {exc}") from exc


def _tool_declarations() -> List[dict]:
    """Gemini function declarations derived from TOOL_REGISTRY."""
    return [
        {
            "name": name,
            "description": meta["description"],
            "parameters": meta["parameters"],
        }
        for name, meta in TOOL_REGISTRY.items()
    ]


def _serialise_history(messages: List[dict]) -> List[dict]:
    """Convert stored messages into provider-neutral history."""
    out = []
    for m in messages:
        role = "user" if m["role"] == "user" else "model"
        out.append({"role": role, "text": m["content"]})
    return out


def _run_turn(
    access_token: str,
    user_id: str,
    conversation_id: str,
    user_message: str,
) -> Tuple[str, List[dict]]:
    """Execute one chat turn. Returns (reply_text, properties_used)."""
    settings = get_settings()
    client = _build_gemini_client()

    history_rows = repo.list_messages(access_token, conversation_id)
    history = _serialise_history(history_rows)

    from google.genai import types as genai_types  # type: ignore

    contents = [
        genai_types.Content(role="user", parts=[genai_types.Part(text=SYSTEM_PROMPT)]),
        *[
            genai_types.Content(
                role=h["role"],
                parts=[genai_types.Part(text=h["text"])],
            )
            for h in history
        ],
        genai_types.Content(role="user", parts=[genai_types.Part(text=user_message)]),
    ]

    tools = [genai_types.Tool(function_declarations=_tool_declarations())]

    properties_used: List[dict] = []

    # Up to 4 tool-call rounds to keep latency bounded.
    for _ in range(4):
        try:
            response = client.models.generate_content(
                model=settings.gemini_model,
                contents=contents,
                config=genai_types.GenerateContentConfig(
                    system_instruction=None,  # already in contents
                    tools=tools,
                    temperature=0.4,
                ),
            )
        except Exception as exc:
            logger.exception("Gemini call failed")
            raise AIProviderError(f"Gemini request failed: {exc}") from exc

        candidate = (response.candidates or [None])[0]
        if candidate is None or not candidate.content or not candidate.content.parts:
            return "I could not generate a reply. Please try again.", properties_used

        # Look for function calls.
        function_calls = [p.function_call for p in candidate.content.parts if getattr(p, "function_call", None)]
        text_parts = [p.text for p in candidate.content.parts if getattr(p, "text", None)]

        if function_calls:
            # Append the model's tool-call turn, then each tool result.
            model_content = candidate.content
            contents.append(model_content)
            for fc in function_calls:
                name = fc.name
                args = dict(fc.args or {})
                meta = TOOL_REGISTRY.get(name)
                if not meta:
                    result: Dict[str, Any] = {"error": f"Unknown tool: {name}"}
                else:
                    try:
                        result = meta["fn"](access_token, args)
                    except Exception as exc:
                        logger.exception("Tool %s failed", name)
                        result = {"error": str(exc)}
                if name == "search_properties" and isinstance(result.get("items"), list):
                    properties_used = result["items"][:10]
                contents.append(
                    genai_types.Content(
                        role="user",
                        parts=[
                            genai_types.Part(
                                function_response=genai_types.FunctionResponse(
                                    name=name,
                                    response={"result": result},
                                )
                            )
                        ],
                    )
                )
            continue

        # No function calls — final text answer.
        reply = "\n".join(t for t in text_parts if t).strip()
        if not reply:
            reply = "I could not generate a reply. Please try again."
        return reply, properties_used

    return (
        "I needed more steps than I can take in one turn. Could you rephrase the request a little?",
        properties_used,
    )


def run_housing_chat(
    access_token: str,
    user_id: str,
    conversation_id: Optional[str],
    user_message: str,
) -> Tuple[str, str, List[dict]]:
    """Entry point used by the FastAPI router.

    Creates a conversation if needed, stores the user message, runs the
    agent, stores the assistant message, and returns
    (conversation_id, reply, properties).
    """
    if conversation_id is None:
        title = user_message.strip().split("\n")[0][:80] or "New conversation"
        conv = repo.create_conversation(access_token, user_id, title)
        conversation_id = conv["id"]

    repo.add_message(access_token, conversation_id, user_id, "user", user_message)

    reply, properties = _run_turn(access_token, user_id, conversation_id, user_message)

    repo.add_message(
        access_token,
        conversation_id,
        user_id,
        "assistant",
        reply,
        properties=properties or None,
    )

    return conversation_id, reply, properties