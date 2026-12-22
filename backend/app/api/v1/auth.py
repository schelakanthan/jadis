"""Authentication and profile endpoints."""
from fastapi import APIRouter, Depends, HTTPException, status

from app.core.config import get_settings
from app.core.dependencies import get_access_token, get_current_user
from app.schemas.auth import AuthStatusResponse, CurrentUser, MeResponse
from app.schemas.profile import ProfileRead, ProfileUpdate
from app.services import profile_service

router = APIRouter(prefix="/auth", tags=["auth"])


@router.get("/status", response_model=AuthStatusResponse)
async def auth_status() -> AuthStatusResponse:
    """Return authentication/config status without revealing secrets."""
    settings = get_settings()
    jwt_mode = "hs256" if settings.supabase_jwt_secret else "jwks"
    return AuthStatusResponse(
        authenticated=False,
        supabase_configured=bool(
            settings.supabase_url
            and settings.supabase_anon_key
            and settings.supabase_service_role_key
        ),
        jwt_mode=jwt_mode,
    )


@router.get("/me", response_model=MeResponse)
async def me(
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
) -> MeResponse:
    """Return the authenticated user's identity and profile."""
    profile = profile_service.get_profile(user.id, token)
    return MeResponse(authenticated=True, user=user, profile=profile)


@router.get("/profile", response_model=ProfileRead)
async def get_profile(
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
) -> ProfileRead:
    """Return the authenticated user's profile."""
    profile = profile_service.get_profile(user.id, token)
    if profile is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Profile not found",
        )
    return profile


@router.put("/profile", response_model=ProfileRead)
async def update_profile(
    payload: ProfileUpdate,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
) -> ProfileRead:
    """Update permitted fields on the authenticated user's profile."""
    try:
        return profile_service.update_profile(user.id, token, payload)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        )