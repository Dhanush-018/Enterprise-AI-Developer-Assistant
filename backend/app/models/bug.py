from sqlalchemy import Column, ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class Bug(BaseModel):
    __tablename__ = "bugs"

    title = Column(String(255), nullable=False)

    description = Column(Text)

    severity = Column(String(50))

    status = Column(String(50))

    task_id = Column(
        UUID(as_uuid=True),
        ForeignKey("tasks.id"),
        nullable=False
    )