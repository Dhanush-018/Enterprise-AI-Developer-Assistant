from uuid import UUID

from sqlalchemy.orm import Session

from app.exceptions.duplicate import DuplicateResourceError
from app.models.microservice import Microservice


class MicroserviceService:

    @staticmethod
    def create(db: Session, microservice):

        existing = (
            db.query(Microservice)
            .filter(
                Microservice.name == microservice.name
            )
            .first()
        )

        if existing:
            raise DuplicateResourceError(
                "Microservice already exists."
            )

        db_microservice = Microservice(
            **microservice.model_dump()
        )

        db.add(db_microservice)
        db.commit()
        db.refresh(db_microservice)

        return db_microservice

    @staticmethod
    def get_all(db: Session):

        return (
            db.query(Microservice)
            .order_by(Microservice.name)
            .all()
        )

    @staticmethod
    def get_by_id(
        db: Session,
        microservice_id: UUID,
    ):

        return (
            db.query(Microservice)
            .filter(
                Microservice.id == microservice_id
            )
            .first()
        )

    @staticmethod
    def update(
        db: Session,
        microservice_id: UUID,
        microservice,
    ):

        db_microservice = (
            db.query(Microservice)
            .filter(
                Microservice.id == microservice_id
            )
            .first()
        )

        if db_microservice is None:
            return None

        update_data = microservice.model_dump(
            exclude_unset=True
        )

        for field, value in update_data.items():
            setattr(
                db_microservice,
                field,
                value,
            )

        db.commit()
        db.refresh(db_microservice)

        return db_microservice

    @staticmethod
    def delete(
        db: Session,
        microservice_id: UUID,
    ):

        db_microservice = (
            db.query(Microservice)
            .filter(
                Microservice.id == microservice_id
            )
            .first()
        )

        if db_microservice is None:
            return False

        db.delete(db_microservice)
        db.commit()

        return True