"""Authentication schemas."""
from pydantic import BaseModel

from app.schemas.profile import ProfileRead


class CurrentUser(BaseModel):
    """Verified identity extracted from a Supabase JWT."""
    id: str
    email: str | None = None
    role: str | None = None


class MeResponse(BaseModel):
    authenticated: bool = True
    user: CurrentUser
    profile: ProfileRead | None = None


class AuthStatusResponse(BaseModel):
    authenticated: bool = False
    supabase_configured: bool
    jwt_mode: str
    api_version: str = "v1"