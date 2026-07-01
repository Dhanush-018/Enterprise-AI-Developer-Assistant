from fastapi import APIRouter

from app.services.database_schema_service import get_database_schema

router = APIRouter(
    prefix="/database",
    tags=["Database"]
)


@router.get("/schema")
def database_schema():

    return get_database_schema()