"""Profile model (lightweight, maps to public.profiles)."""
from dataclasses import dataclass
from datetime import datetime


@dataclass
class Profile:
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