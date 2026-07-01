from uuid import UUID

from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException
from fastapi import status
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.database.dependencies import get_db
from app.models.user import User
from app.schemas.microservice import (
    MicroserviceCreate,
    MicroserviceResponse,
    MicroserviceUpdate,
)
from app.services.microservice_service import MicroserviceService

router = APIRouter(
    prefix="/microservices",
    tags=["Microservices"],
)


@router.post(
    "",
    response_model=MicroserviceResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_microservice(
    microservice: MicroserviceCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return MicroserviceService.create(
        db,
        microservice,
    )


@router.get(
    "",
    response_model=list[MicroserviceResponse],
)
def get_microservices(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return MicroserviceService.get_all(db)


@router.get(
    "/{microservice_id}",
    response_model=MicroserviceResponse,
)
def get_microservice(
    microservice_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    microservice = MicroserviceService.get_by_id(
        db,
        microservice_id,
    )

    if microservice is None:
        raise HTTPException(
            status_code=404,
            detail="Microservice not found",
        )

    return microservice


@router.put(
    "/{microservice_id}",
    response_model=MicroserviceResponse,
)
def update_microservice(
    microservice_id: UUID,
    microservice: MicroserviceUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    updated = MicroserviceService.update(
        db,
        microservice_id,
        microservice,
    )

    if updated is None:
        raise HTTPException(
            status_code=404,
            detail="Microservice not found",
        )

    return updated


@router.delete(
    "/{microservice_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_microservice(
    microservice_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    deleted = MicroserviceService.delete(
        db,
        microservice_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Microservice not found",
        )

    return None