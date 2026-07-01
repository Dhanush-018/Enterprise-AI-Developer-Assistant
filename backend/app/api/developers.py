from uuid import UUID

from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException
from fastapi import status
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.database.dependencies import get_db
from app.models.user import User
from app.schemas.developer import (
    DeveloperCreate,
    DeveloperResponse,
    DeveloperUpdate,
)
from app.services.developer_service import DeveloperService

router = APIRouter(
    prefix="/developers",
    tags=["Developers"],
)


@router.post(
    "",
    response_model=DeveloperResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_developer(
    developer: DeveloperCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return DeveloperService.create(
        db,
        developer,
    )


@router.get(
    "",
    response_model=list[DeveloperResponse],
)
def get_developers(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return DeveloperService.get_all(db)


@router.get(
    "/{developer_id}",
    response_model=DeveloperResponse,
)
def get_developer(
    developer_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    developer = DeveloperService.get_by_id(
        db,
        developer_id,
    )

    if developer is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Developer not found",
        )

    return developer


@router.put(
    "/{developer_id}",
    response_model=DeveloperResponse,
)
def update_developer(
    developer_id: UUID,
    developer: DeveloperUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    updated = DeveloperService.update(
        db,
        developer_id,
        developer,
    )

    if updated is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Developer not found",
        )

    return updated


@router.delete(
    "/{developer_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_developer(
    developer_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    deleted = DeveloperService.delete(
        db,
        developer_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Developer not found",
        )

    return None