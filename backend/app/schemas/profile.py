"""Profile schemas."""
from datetime import datetime
from pydantic import BaseModel, Field


class ProfileRead(BaseModel):
    id: str
    full_name: str | None = None
    preferred_language: str = "en"
    country_of_origin: str | None = None
    current_city: str | None = None
    university: str | None = None
    study_status: str | None = None
    profile_completed: bool = False
    created_at: datetime | None = None
    updated_at: datetime | None = None


class ProfileUpdate(BaseModel):
    """Only permitted fields. Protected fields (id, role, permissions) excluded."""
    full_name: str | None = Field(default=None, max_length=200)
    preferred_language: str | None = Field(default=None, max_length=10)
    country_of_origin: str | None = Field(default=None, max_length=100)
    current_city: str | None = Field(default=None, max_length=100)
    university: str | None = Field(default=None, max_length=200)
    study_status: str | None = Field(default=None, max_length=50)
    profile_completed: bool | None = None