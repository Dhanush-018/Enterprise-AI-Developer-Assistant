from uuid import UUID

from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException
from fastapi import status
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.database.dependencies import get_db
from app.models.user import User
from app.schemas.repository import (
    RepositoryCreate,
    RepositoryResponse,
    RepositoryUpdate,
)
from app.services.repository_service import RepositoryService

router = APIRouter(
    prefix="/repositories",
    tags=["Repositories"],
)


@router.post(
    "",
    response_model=RepositoryResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_repository(
    repository: RepositoryCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return RepositoryService.create(
        db,
        repository,
    )


@router.get(
    "",
    response_model=list[RepositoryResponse],
)
def get_repositories(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return RepositoryService.get_all(db)


@router.get(
    "/{repository_id}",
    response_model=RepositoryResponse,
)
def get_repository(
    repository_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    repository = RepositoryService.get_by_id(
        db,
        repository_id,
    )

    if repository is None:
        raise HTTPException(
            status_code=404,
            detail="Repository not found",
        )

    return repository


@router.put(
    "/{repository_id}",
    response_model=RepositoryResponse,
)
def update_repository(
    repository_id: UUID,
    repository: RepositoryUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    updated = RepositoryService.update(
        db,
        repository_id,
        repository,
    )

    if updated is None:
        raise HTTPException(
            status_code=404,
            detail="Repository not found",
        )

    return updated


@router.delete(
    "/{repository_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_repository(
    repository_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    deleted = RepositoryService.delete(
        db,
        repository_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Repository not found",
        )

    return None