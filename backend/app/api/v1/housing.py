"""Housing Agent API endpoints.

Mounted at /api/v1/housing by app/api/v1/router.py. If your frontend expects
/api/housing/... (without /v1), either change the `API` object in
housing.tsx or mount this router twice.
"""
from fastapi import APIRouter, Depends, HTTPException, Query, status

from app.core.dependencies import get_access_token, get_current_user
from app.schemas.auth import CurrentUser
from app.schemas.housing import (
    ApplicationCreate,
    ApplicationOut,
    ApplicationUpdate,
    ChatRequest,
    ChatResponse,
    ConversationCreate,
    ConversationDetail,
    ConversationRename,
    ConversationSummary,
    DocumentExplainRequest,
    DocumentExplainResponse,
    FavouriteOut,
    GenerateMessageRequest,
    GenerateMessageResponse,
    PropertyListResponse,
    PropertyOut,
    PropertySearchParams,
    ScamAnalysisRequest,
    ScamAnalysisResponse,
)
from app.services import (
    housing_service,
    landlord_message_service,
    property_service,
    scam_detection_service,
)
from app.database import housing_repository as repo
from app.agents.housing.agent import AIProviderError

router = APIRouter(prefix="/housing", tags=["housing"])


# ── Chat ─────────────────────────────────────────────────────────────

@router.post("/chat", response_model=ChatResponse)
async def chat(
    payload: ChatRequest,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
) -> ChatResponse:
    try:
        return housing_service.chat(token, user.id, payload.message, payload.conversation_id)
    except AIProviderError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        )


# ── Conversations ────────────────────────────────────────────────────

@router.get("/conversations", response_model=list[ConversationSummary])
async def list_conversations(
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    return housing_service.list_conversations(token)


@router.post("/conversations", response_model=ConversationSummary)
async def create_conversation(
    payload: ConversationCreate,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    return housing_service.create_conversation(token, user.id, payload.title)


@router.get("/conversations/{conversation_id}", response_model=ConversationDetail)
async def get_conversation(
    conversation_id: str,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    detail = housing_service.get_conversation_detail(token, conversation_id)
    if detail is None:
        raise HTTPException(status_code=404, detail="Conversation not found")
    return detail


@router.patch("/conversations/{conversation_id}", response_model=ConversationSummary)
async def rename_conversation(
    conversation_id: str,
    payload: ConversationRename,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    row = repo.rename_conversation(token, conversation_id, payload.title)
    if row is None:
        raise HTTPException(status_code=404, detail="Conversation not found")
    return ConversationSummary(**row)


@router.delete("/conversations/{conversation_id}", status_code=204)
async def delete_conversation(
    conversation_id: str,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    repo.delete_conversation(token, conversation_id)
    return None


# ── Properties ───────────────────────────────────────────────────────

@router.get("/properties", response_model=PropertyListResponse)
async def list_properties(
    city: str | None = Query(default=None),
    postal_code: str | None = Query(default=None),
    max_warmmiete: float | None = Query(default=None),
    min_rooms: float | None = Query(default=None),
    max_rooms: float | None = Query(default=None),
    min_area: float | None = Query(default=None),
    max_area: float | None = Query(default=None),
    furnished: bool | None = Query(default=None),
    property_type: str | None = Query(default=None),
    anmeldung_possible: bool | None = Query(default=None),
    limit: int = Query(default=20, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    params = PropertySearchParams(
        city=city, postal_code=postal_code, max_warmmiete=max_warmmiete,
        min_rooms=min_rooms, max_rooms=max_rooms, min_area=min_area,
        max_area=max_area, furnished=furnished, property_type=property_type,
        anmeldung_possible=anmeldung_possible, limit=limit, offset=offset,
    )
    items = property_service.search(token, params)
    return PropertyListResponse(items=items, total=len(items), limit=limit, offset=offset)


@router.get("/properties/{property_id}", response_model=PropertyOut)
async def get_property(
    property_id: str,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    prop = property_service.get(token, property_id)
    if prop is None:
        raise HTTPException(status_code=404, detail="Property not found")
    return prop


# ── Favourites ───────────────────────────────────────────────────────

@router.get("/favourites", response_model=list[FavouriteOut])
async def list_favourites(
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    rows = repo.list_favourites(token)
    return [FavouriteOut(property_id=r["property_id"], created_at=r.get("created_at")) for r in rows]


@router.post("/favourites/{property_id}", response_model=FavouriteOut, status_code=201)
async def add_favourite(
    property_id: str,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    row = repo.add_favourite(token, user.id, property_id)
    return FavouriteOut(property_id=row["property_id"], created_at=row.get("created_at"))


@router.delete("/favourites/{property_id}", status_code=204)
async def remove_favourite(
    property_id: str,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    repo.remove_favourite(token, property_id)
    return None


# ── Applications ─────────────────────────────────────────────────────

@router.get("/applications", response_model=list[ApplicationOut])
async def list_applications(
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    return [ApplicationOut(**r) for r in repo.list_applications(token)]


@router.post("/applications", response_model=ApplicationOut, status_code=201)
async def create_application(
    payload: ApplicationCreate,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    row = repo.create_application(token, user.id, payload.model_dump(exclude_unset=True))
    return ApplicationOut(**row)


@router.put("/applications/{application_id}", response_model=ApplicationOut)
async def update_application(
    application_id: str,
    payload: ApplicationUpdate,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    row = repo.update_application(token, application_id, payload.model_dump(exclude_unset=True))
    if row is None:
        raise HTTPException(status_code=404, detail="Application not found")
    return ApplicationOut(**row)


@router.delete("/applications/{application_id}", status_code=204)
async def delete_application(
    application_id: str,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    repo.delete_application(token, application_id)
    return None


# ── Utilities ────────────────────────────────────────────────────────

@router.post("/generate-message", response_model=GenerateMessageResponse)
async def generate_message(
    payload: GenerateMessageRequest,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    try:
        return GenerateMessageResponse(**landlord_message_service.generate_message(payload.message_type, payload.notes))
    except AIProviderError as exc:
        raise HTTPException(status_code=503, detail=str(exc))


@router.post("/analyse-scam", response_model=ScamAnalysisResponse)
async def analyse_scam(
    payload: ScamAnalysisRequest,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    return ScamAnalysisResponse(**scam_detection_service.analyse(payload.text))


@router.post("/explain-document", response_model=DocumentExplainResponse)
async def explain_document(
    payload: DocumentExplainRequest,
    user: CurrentUser = Depends(get_current_user),
    token: str = Depends(get_access_token),
):
    # Static knowledge for the core documents; no AI call needed.
    from app.services.rental_documents import explain_document as _explain
    data = _explain(payload.document)
    if data is None:
        raise HTTPException(status_code=404, detail=f"Unknown document: {payload.document}")
    return DocumentExplainResponse(**data)