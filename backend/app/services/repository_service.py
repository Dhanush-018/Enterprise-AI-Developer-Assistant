from uuid import UUID

from sqlalchemy.orm import Session

from app.exceptions.duplicate import DuplicateResourceError
from app.models.repository import Repository
from app.schemas.repository import (
    RepositoryCreate,
    RepositoryUpdate,
)


class RepositoryService:

    @staticmethod
    def create(
        db: Session,
        repository: RepositoryCreate,
    ) -> Repository:

        existing = (
            db.query(Repository)
            .filter(Repository.name == repository.name)
            .first()
        )

        if existing:
            raise DuplicateResourceError(
                "Repository already exists."
            )

        db_repository = Repository(
            **repository.model_dump()
        )

        db.add(db_repository)
        db.commit()
        db.refresh(db_repository)

        return db_repository

    @staticmethod
    def get_all(
        db: Session,
    ) -> list[Repository]:

        return (
            db.query(Repository)
            .order_by(Repository.name)
            .all()
        )

    @staticmethod
    def get_by_id(
        db: Session,
        repository_id: UUID,
    ):

        return (
            db.query(Repository)
            .filter(
                Repository.id == repository_id
            )
            .first()
        )

    @staticmethod
    def update(
        db: Session,
        repository_id: UUID,
        repository: RepositoryUpdate,
    ):

        db_repository = (
            db.query(Repository)
            .filter(
                Repository.id == repository_id
            )
            .first()
        )

        if db_repository is None:
            return None

        update_data = repository.model_dump(
            exclude_unset=True
        )

        for field, value in update_data.items():
            setattr(
                db_repository,
                field,
                value,
            )

        db.commit()
        db.refresh(db_repository)

        return db_repository

    @staticmethod
    def delete(
        db: Session,
        repository_id: UUID,
    ):

        db_repository = (
            db.query(Repository)
            .filter(
                Repository.id == repository_id
            )
            .first()
        )

        if db_repository is None:
            return False

        db.delete(db_repository)
        db.commit()

        return True