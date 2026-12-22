"""Tool definitions that the Housing Agent can call.
Each tool is a plain Python function that receives validated args and returns
a JSON-serialisable dict. The model never executes SQL or Python directly."""
from typing import Any, Dict, List

from app.database import housing_repository as repo
from app.schemas.housing import PropertySearchParams


def search_properties(access_token: str, args: Dict[str, Any]) -> Dict[str, Any]:
    """Search the housing_properties catalogue with the given filters."""
    try:
        params = PropertySearchParams(**args)
    except Exception as exc:
        return {"error": f"Invalid search filters: {exc}", "items": []}

    items = repo.search_properties(access_token, params.model_dump())
    return {"items": items, "count": len(items)}


def get_property_details(access_token: str, args: Dict[str, Any]) -> Dict[str, Any]:
    property_id = args.get("property_id")
    if not property_id:
        return {"error": "property_id is required"}
    row = repo.get_property(access_token, property_id)
    if not row:
        return {"error": "Property not found"}
    return row


TOOL_REGISTRY = {
    "search_properties": {
        "fn": search_properties,
        "description": (
            "Search accommodation in the JADIS housing catalogue. Use this whenever the user "
            "describes what they are looking for. Filters: city, postal_code, max_warmmiete, "
            "min_rooms, max_rooms, min_area, max_area, furnished (bool), property_type "
            "(apartment|house|shared), anmeldung_possible (bool), limit, offset."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "city": {"type": "string"},
                "postal_code": {"type": "string"},
                "max_warmmiete": {"type": "number"},
                "min_rooms": {"type": "number"},
                "max_rooms": {"type": "number"},
                "min_area": {"type": "number"},
                "max_area": {"type": "number"},
                "furnished": {"type": "boolean"},
                "property_type": {"type": "string"},
                "anmeldung_possible": {"type": "boolean"},
                "limit": {"type": "integer", "default": 10},
            },
        },
    },
    "get_property_details": {
        "fn": get_property_details,
        "description": "Fetch full details for a single property by its id.",
        "parameters": {
            "type": "object",
            "properties": {"property_id": {"type": "string"}},
            "required": ["property_id"],
        },
    },
}