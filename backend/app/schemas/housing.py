"""Schemas for the Housing Agent API."""
from datetime import date, datetime
from typing import List, Optional

from pydantic import BaseModel, Field


class PropertyOut(BaseModel):
    id: str
    title: str
    description: Optional[str] = None
    address: Optional[str] = None
    city: str
    postal_code: Optional[str] = None
    neighbourhood: Optional[str] = None
    kaltmiete: Optional[float] = None
    nebenkosten: Optional[float] = None
    warmmiete: Optional[float] = None
    deposit: Optional[float] = None
    rooms: Optional[float] = None
    area_sqm: Optional[float] = None
    furnished: Optional[bool] = None
    property_type: Optional[str] = None
    available_from: Optional[date] = None
    anmeldung_possible: Optional[bool] = None
    image_url: Optional[str] = None
    listing_url: Optional[str] = None
    source: Optional[str] = None
    is_demo: bool = True
    last_verified_at: Optional[datetime] = None


class PropertySearchParams(BaseModel):
    city: Optional[str] = None
    postal_code: Optional[str] = None
    max_warmmiete: Optional[float] = None
    min_rooms: Optional[float] = None
    max_rooms: Optional[float] = None
    min_area: Optional[float] = None
    max_area: Optional[float] = None
    furnished: Optional[bool] = None
    property_type: Optional[str] = None
    anmeldung_possible: Optional[bool] = None
    limit: int = 20
    offset: int = 0


class PropertyListResponse(BaseModel):
    items: List[PropertyOut]
    total: int
    limit: int
    offset: int


class ConversationSummary(BaseModel):
    id: str
    title: str
    updated_at: Optional[datetime] = None


class MessageOut(BaseModel):
    id: str
    role: str
    content: str
    properties: Optional[List[PropertyOut]] = None


class ConversationDetail(BaseModel):
    id: str
    title: str
    messages: List[MessageOut]


class ConversationCreate(BaseModel):
    title: str = "New conversation"


class ConversationRename(BaseModel):
    title: str = Field(min_length=1, max_length=200)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=4000)
    conversation_id: Optional[str] = None


class ChatResponse(BaseModel):
    conversation_id: str
    reply: str
    properties: Optional[List[PropertyOut]] = None


class FavouriteOut(BaseModel):
    property_id: str
    created_at: Optional[datetime] = None


class ApplicationCreate(BaseModel):
    property_id: str
    stage: str = "interested"
    notes: Optional[str] = None
    viewing_at: Optional[datetime] = None


class ApplicationUpdate(BaseModel):
    stage: Optional[str] = None
    notes: Optional[str] = None
    viewing_at: Optional[datetime] = None


class ApplicationOut(BaseModel):
    id: str
    property_id: str
    stage: str
    notes: Optional[str] = None
    viewing_at: Optional[datetime] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None


class GenerateMessageRequest(BaseModel):
    message_type: str = "initial_enquiry"
    property_id: Optional[str] = None
    notes: Optional[str] = None


class GenerateMessageResponse(BaseModel):
    subject_de: str
    message_de: str
    message_en: str


class ScamAnalysisRequest(BaseModel):
    text: str = Field(min_length=1, max_length=6000)


class ScamAnalysisResponse(BaseModel):
    risk: str
    signals: List[str]
    explanation: str
    next_steps: List[str]


class DocumentExplainRequest(BaseModel):
    document: str = Field(min_length=1, max_length=100)


class DocumentExplainResponse(BaseModel):
    document: str
    what_it_is: str
    why_landlords_request: str
    who_issues: str
    when_needed: str
    what_to_check: str