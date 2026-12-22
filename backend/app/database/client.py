"""Supabase client singletons.

- `get_supabase_user_client(token)` — anon key + user JWT, respects RLS.
- `get_supabase_admin_client()` — service role, bypasses RLS (backend only).
"""
from functools import lru_cache

from supabase import Client, create_client

from app.core.config import get_settings


@lru_cache(maxsize=1)
def get_supabase_admin_client() -> Client:
    """Service-role client for backend-only operations.

    NEVER expose this client or its key to the frontend.
    """
    settings = get_settings()
    if not settings.supabase_url or not settings.supabase_service_role_key:
        raise RuntimeError(
            "SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set"
        )
    return create_client(settings.supabase_url, settings.supabase_service_role_key)


def get_supabase_user_client(access_token: str) -> Client:
    """Anon-key client scoped to a user's JWT, enforcing RLS."""
    settings = get_settings()
    if not settings.supabase_url or not settings.supabase_anon_key:
        raise RuntimeError("SUPABASE_URL and SUPABASE_ANON_KEY must be set")
    client = create_client(settings.supabase_url, settings.supabase_anon_key)
    client.postgrest.auth(access_token)
    return client