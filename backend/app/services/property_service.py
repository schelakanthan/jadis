"""Property search service (thin wrapper over the repository)."""
from typing import List

from app.database import housing_repository as repo
from app.schemas.housing import PropertyOut, PropertySearchParams


def search(access_token: str, params: PropertySearchParams) -> List[PropertyOut]:
    rows = repo.search_properties(access_token, params.model_dump())
    return [PropertyOut(**r) for r in rows]


def get(access_token: str, property_id: str) -> PropertyOut | None:
    row = repo.get_property(access_token, property_id)
    return PropertyOut(**row) if row else None