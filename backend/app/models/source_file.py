from sqlalchemy import Column, ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class SourceFile(BaseModel):
    __tablename__ = "source_files"

    filename = Column(String(255), nullable=False)

    language = Column(String(50))

    file_path = Column(String(500))

    project_id = Column(
        UUID(as_uuid=True),
        ForeignKey("projects.id"),
        nullable=False
    )