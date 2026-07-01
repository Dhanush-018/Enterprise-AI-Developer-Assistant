from sqlalchemy import Column, ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class Task(BaseModel):
    __tablename__ = "tasks"

    title = Column(String(255), nullable=False)

    description = Column(Text)

    status = Column(String(50))

    project_id = Column(
        UUID(as_uuid=True),
        ForeignKey("projects.id"),
        nullable=False
    )

    user_story_id = Column(
        UUID(as_uuid=True),
        ForeignKey("user_stories.id"),
        nullable=False
    )

    developer_id = Column(
        UUID(as_uuid=True),
        ForeignKey("developers.id"),
        nullable=True
    )