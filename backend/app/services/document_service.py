from uuid import UUID

from sqlalchemy.orm import Session

from app.models.document import Document


class DocumentService:

    @staticmethod
    def get_all(db: Session):
        return (
            db.query(Document)
            .order_by(Document.created_at.desc())
            .all()
        )

    @staticmethod
    def get_by_id(
        db: Session,
        document_id: UUID,
    ):
        return (
            db.query(Document)
            .filter(Document.id == document_id)
            .first()
        )

    @staticmethod
    def delete(
        db: Session,
        document_id: UUID,
    ):
        document = (
            db.query(Document)
            .filter(Document.id == document_id)
            .first()
        )

        if document is None:
            return False

        db.delete(document)
        db.commit()

        return True