"""Repository for housing data. Always uses the user-scoped Supabase client
so Row Level Security is enforced."""
from typing import List, Optional

from app.database.client import get_supabase_user_client


# ── Conversations ────────────────────────────────────────────────────

def list_conversations(access_token: str) -> List[dict]:
    client = get_supabase_user_client(access_token)
    resp = (
        client.table("housing_conversations")
        .select("id,title,updated_at")
        .order("updated_at", desc=True)
        .execute()
    )
    return resp.data or []


def create_conversation(access_token: str, user_id: str, title: str) -> dict:
    client = get_supabase_user_client(access_token)
    resp = (
        client.table("housing_conversations")
        .insert({"user_id": user_id, "title": title})
        .execute()
    )
    if not resp.data:
        raise RuntimeError("Failed to create conversation")
    return resp.data[0]


def get_conversation(access_token: str, conversation_id: str) -> Optional[dict]:
    client = get_supabase_user_client(access_token)
    resp = (
        client.table("housing_conversations")
        .select("id,title")
        .eq("id", conversation_id)
        .execute()
    )
    return (resp.data or [None])[0]


def rename_conversation(access_token: str, conversation_id: str, title: str) -> Optional[dict]:
    client = get_supabase_user_client(access_token)
    resp = (
        client.table("housing_conversations")
        .update({"title": title})
        .eq("id", conversation_id)
        .execute()
    )
    return resp.data[0] if resp.data else None


def delete_conversation(access_token: str, conversation_id: str) -> None:
    client = get_supabase_user_client(access_token)
    client.table("housing_conversations").delete().eq("id", conversation_id).execute()


def list_messages(access_token: str, conversation_id: str) -> List[dict]:
    client = get_supabase_user_client(access_token)
    resp = (
        client.table("housing_messages")
        .select("id,role,content,properties,created_at")
        .eq("conversation_id", conversation_id)
        .order("created_at", desc=False)
        .execute()
    )
    return resp.data or []


def add_message(
    access_token: str,
    conversation_id: str,
    user_id: str,
    role: str,
    content: str,
    properties: Optional[list] = None,
) -> dict:
    client = get_supabase_user_client(access_token)
    resp = (
        client.table("housing_messages")
        .insert(
            {
                "conversation_id": conversation_id,
                "user_id": user_id,
                "role": role,
                "content": content,
                "properties": properties,
            }
        )
        .execute()
    )
    if not resp.data:
        raise RuntimeError("Failed to add message")
    return resp.data[0]


# ── Properties ───────────────────────────────────────────────────────

def search_properties(access_token: str, filters: dict) -> List[dict]:
    client = get_supabase_user_client(access_token)
    q = client.table("housing_properties").select("*")
    if filters.get("city"):
        q = q.ilike("city", f"%{filters['city']}%")
    if filters.get("postal_code"):
        q = q.eq("postal_code", filters["postal_code"])
    if filters.get("max_warmmiete") is not None:
        q = q.lte("warmmiete", filters["max_warmmiete"])
    if filters.get("min_rooms") is not None:
        q = q.gte("rooms", filters["min_rooms"])
    if filters.get("max_rooms") is not None:
        q = q.lte("rooms", filters["max_rooms"])
    if filters.get("min_area") is not None:
        q = q.gte("area_sqm", filters["min_area"])
    if filters.get("max_area") is not None:
        q = q.lte("area_sqm", filters["max_area"])
    if filters.get("furnished") is not None:
        q = q.eq("furnished", filters["furnished"])
    if filters.get("property_type"):
        q = q.eq("property_type", filters["property_type"])
    if filters.get("anmeldung_possible") is not None:
        q = q.eq("anmeldung_possible", filters["anmeldung_possible"])
    q = q.order("created_at", desc=True).range(
        filters.get("offset", 0),
        filters.get("offset", 0) + filters.get("limit", 20) - 1,
    )
    resp = q.execute()
    return resp.data or []


def get_property(access_token: str, property_id: str) -> Optional[dict]:
    client = get_supabase_user_client(access_token)
    resp = (
        client.table("housing_properties")
        .select("*")
        .eq("id", property_id)
        .execute()
    )
    return (resp.data or [None])[0]


# ── Favourites ───────────────────────────────────────────────────────

def list_favourites(access_token: str) -> List[dict]:
    client = get_supabase_user_client(access_token)
    resp = client.table("housing_favourites").select("*").execute()
    return resp.data or []


def add_favourite(access_token: str, user_id: str, property_id: str) -> dict:
    client = get_supabase_user_client(access_token)
    resp = (
        client.table("housing_favourites")
        .insert({"user_id": user_id, "property_id": property_id})
        .execute()
    )
    if not resp.data:
        raise RuntimeError("Failed to add favourite")
    return resp.data[0]


def remove_favourite(access_token: str, property_id: str) -> None:
    client = get_supabase_user_client(access_token)
    client.table("housing_favourites").delete().eq("property_id", property_id).execute()


# ── Applications ─────────────────────────────────────────────────────

def list_applications(access_token: str) -> List[dict]:
    client = get_supabase_user_client(access_token)
    resp = (
        client.table("housing_applications")
        .select("*")
        .order("updated_at", desc=True)
        .execute()
    )
    return resp.data or []


def create_application(access_token: str, user_id: str, payload: dict) -> dict:
    client = get_supabase_user_client(access_token)
    row = {"user_id": user_id, **payload}
    resp = client.table("housing_applications").insert(row).execute()
    if not resp.data:
        raise RuntimeError("Failed to create application")
    return resp.data[0]


def update_application(access_token: str, application_id: str, payload: dict) -> Optional[dict]:
    client = get_supabase_user_client(access_token)
    resp = (
        client.table("housing_applications")
        .update(payload)
        .eq("id", application_id)
        .execute()
    )
    return resp.data[0] if resp.data else None


def delete_application(access_token: str, application_id: str) -> None:
    client = get_supabase_user_client(access_token)
    client.table("housing_applications").delete().eq("id", application_id).execute()