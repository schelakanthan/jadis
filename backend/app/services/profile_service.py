"""Profile read/update service using the user-scoped Supabase client."""
from app.database.client import get_supabase_user_client
from app.schemas.profile import ProfileRead, ProfileUpdate


def get_profile(user_id: str, access_token: str) -> ProfileRead | None:
    client = get_supabase_user_client(access_token)
    resp = (
        client.table("profiles")
        .select("*")
        .eq("id", user_id)
        .execute()
    )
    if not resp.data:
        return None
    return ProfileRead(**resp.data[0])
    

def update_profile(
    user_id: str,
    access_token: str,
    payload: ProfileUpdate,
) -> ProfileRead:
    client = get_supabase_user_client(access_token)
    updates = payload.model_dump(exclude_unset=True)
    if not updates:
        current = get_profile(user_id, access_token)
        if current is None:
            raise ValueError("Profile not found")
        return current
    resp = (
        client.table("profiles")
        .update(updates)
        .eq("id", user_id)
        .select("*")
        .single()
        .execute()
    )
    return ProfileRead(**resp.data)