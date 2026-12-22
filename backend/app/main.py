"""FastAPI application entrypoint for the JADIS backend."""
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.v1.router import api_router
from app.core.config import get_settings
from app.core.logging import configure_logging

settings = get_settings()


def create_app() -> FastAPI:
    """Application factory."""
    configure_logging()

    app = FastAPI(
        title=settings.app_name,
        version="0.1.0",
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
        debug=settings.debug,
    )

    # CORS — only configured origins, never wildcard with credentials.
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allow_headers=["Authorization", "Content-Type"],
    )

    # Global exception handler — ensures unhandled 500s still carry CORS
    # headers, so the browser shows the real error instead of a fake
    # "blocked by CORS policy" message.
    @app.exception_handler(Exception)
    async def catch_all_exception(request: Request, exc: Exception) -> JSONResponse:
        origin = request.headers.get("Origin")
        headers = {}
        if origin and origin in settings.cors_origins:
            headers["Access-Control-Allow-Origin"] = origin
            headers["Access-Control-Allow-Credentials"] = "true"

        detail = (
            f"Internal server error: {type(exc).__name__}"
            if settings.debug
            else "Internal server error"
        )
        # Log the exception type at ERROR level for diagnosis.
        # Never log the full token or secrets.
        import logging
        logging.getLogger(__name__).error(
            "Unhandled exception on %s %s: %s",
            request.method,
            request.url.path,
            type(exc).__name__,
            exc_info=settings.debug,
        )

        return JSONResponse(
            status_code=500,
            content={"detail": detail},
            headers=headers,
        )

    # Health endpoint (unauthenticated).
    @app.get("/health", tags=["health"])
    async def health() -> dict:
        return {
            "status": "ok",
            "app": settings.app_name,
            "env": settings.app_env,
        }

    # Versioned API.
    app.include_router(api_router)

    return app


app = create_app()