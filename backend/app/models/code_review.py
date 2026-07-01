from sqlalchemy import Column, ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class CodeReview(BaseModel):
    __tablename__ = "code_reviews"

    review_status = Column(String(50))

    comments = Column(Text)

    task_id = Column(
        UUID(as_uuid=True),
        ForeignKey("tasks.id"),
        nullable=False
    )

    reviewer_id = Column(
        UUID(as_uuid=True),
        ForeignKey("developers.id"),
        nullable=False
    )