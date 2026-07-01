from sqlalchemy import Column, Date, ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class Release(BaseModel):
    __tablename__ = "releases"

    version = Column(String(50), nullable=False)

    release_date = Column(Date)

    release_notes = Column(String(500))

    project_id = Column(
        UUID(as_uuid=True),
        ForeignKey("projects.id"),
        nullable=False
    )