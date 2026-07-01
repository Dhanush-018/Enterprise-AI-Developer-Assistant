from sqlalchemy import Column, ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class UserStory(BaseModel):
    __tablename__ = "user_stories"

    title = Column(String(255), nullable=False)

    description = Column(Text)

    priority = Column(String(50))

    status = Column(String(50))

    project_id = Column(
        UUID(as_uuid=True),
        ForeignKey("projects.id"),
        nullable=False
    )