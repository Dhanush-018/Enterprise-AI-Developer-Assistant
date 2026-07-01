from sqlalchemy import Column, ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class Repository(BaseModel):
    __tablename__ = "repositories"

    name = Column(String(150), nullable=False)

    github_url = Column(String(255))

    branch = Column(String(100))

    project_id = Column(
        UUID(as_uuid=True),
        ForeignKey("projects.id"),
        nullable=False
    )