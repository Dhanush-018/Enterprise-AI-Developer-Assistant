from uuid import UUID

from sqlalchemy.orm import Session

from app.models.developer import Developer
from app.schemas.developer import DeveloperCreate
from app.schemas.developer import DeveloperUpdate


class DeveloperService:

    @staticmethod
    def create(
        db: Session,
        developer: DeveloperCreate,
    ) -> Developer:

        existing_email = (
            db.query(Developer)
            .filter(Developer.email == developer.email)
            .first()
        )

        if existing_email:
            raise ValueError(
                "Developer email already exists."
            )

        existing_user = (
            db.query(Developer)
            .filter(Developer.user_id == developer.user_id)
            .first()
        )

        if existing_user:
            raise ValueError(
                "User is already mapped to a developer."
            )

        db_developer = Developer(
            **developer.model_dump()
        )

        db.add(db_developer)
        db.commit()
        db.refresh(db_developer)

        return db_developer

    @staticmethod
    def get_all(
        db: Session,
    ) -> list[Developer]:

        return (
            db.query(Developer)
            .order_by(Developer.full_name)
            .all()
        )

    @staticmethod
    def get_by_id(
        db: Session,
        developer_id: UUID,
    ) -> Developer | None:

        return (
            db.query(Developer)
            .filter(Developer.id == developer_id)
            .first()
        )

    @staticmethod
    def update(
        db: Session,
        developer_id: UUID,
        developer: DeveloperUpdate,
    ) -> Developer | None:

        db_developer = (
            db.query(Developer)
            .filter(Developer.id == developer_id)
            .first()
        )

        if db_developer is None:
            return None

        update_data = developer.model_dump(exclude_unset=True)

        for field, value in update_data.items():
            setattr(db_developer, field, value)

        db.commit()
        db.refresh(db_developer)

        return db_developer

    @staticmethod
    def delete(
        db: Session,
        developer_id: UUID,
    ) -> bool:

        db_developer = (
            db.query(Developer)
            .filter(Developer.id == developer_id)
            .first()
        )

        if db_developer is None:
            return False

        db.delete(db_developer)
        db.commit()

        return True