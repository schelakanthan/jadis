"""High-level service used by the housing router."""
from typing import List

from app.agents.housing.agent import run_housing_chat
from app.database import housing_repository as repo
from app.schemas.housing import (
    ChatResponse,
    ConversationDetail,
    ConversationSummary,
    MessageOut,
    PropertyOut,
)


def list_conversations(access_token: str) -> List[ConversationSummary]:
    rows = repo.list_conversations(access_token)
    return [ConversationSummary(**r) for r in rows]


def create_conversation(access_token: str, user_id: str, title: str) -> ConversationSummary:
    row = repo.create_conversation(access_token, user_id, title)
    return ConversationSummary(**row)


def get_conversation_detail(access_token: str, conversation_id: str) -> ConversationDetail | None:
    conv = repo.get_conversation(access_token, conversation_id)
    if not conv:
        return None
    rows = repo.list_messages(access_token, conversation_id)
    messages = []
    for r in rows:
        props = None
        if r.get("properties"):
            props = [PropertyOut(**p) for p in r["properties"]]
        messages.append(
            MessageOut(id=r["id"], role=r["role"], content=r["content"], properties=props)
        )
    return ConversationDetail(id=conv["id"], title=conv["title"], messages=messages)


def chat(access_token: str, user_id: str, message: str, conversation_id: str | None) -> ChatResponse:
    cid, reply, properties = run_housing_chat(access_token, user_id, conversation_id, message)
    props = [PropertyOut(**p) for p in properties] if properties else None
    return ChatResponse(conversation_id=cid, reply=reply, properties=props)