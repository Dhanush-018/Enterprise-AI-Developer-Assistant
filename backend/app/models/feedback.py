from sqlalchemy import Boolean, Column, ForeignKey, Text
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class Feedback(BaseModel):
    __tablename__ = "feedback"

    comments = Column(Text)

    is_helpful = Column(Boolean)

    chat_id = Column(
        UUID(as_uuid=True),
        ForeignKey("chat_history.id"),
        nullable=False
    )