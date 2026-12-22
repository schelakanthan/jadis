"""Versioned API router. Future agents mount under /api/v1/<agent>/."""
from fastapi import APIRouter

from app.api.v1.auth import router as auth_router
from app.api.v1.housing import router as housing_router
from app.core.config import get_settings

settings = get_settings()

api_router = APIRouter(prefix=settings.api_v1_prefix, tags=["v1"])


@api_router.get("/ping", tags=["meta"])
async def ping() -> dict:
    """Lightweight liveness probe for the v1 API."""
    return {"status": "ok", "version": "v1"}


api_router.include_router(auth_router)
api_router.include_router(housing_router)