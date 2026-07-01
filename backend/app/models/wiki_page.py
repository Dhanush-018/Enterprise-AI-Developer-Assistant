from sqlalchemy import Column, ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class WikiPage(BaseModel):
    __tablename__ = "wiki_pages"

    title = Column(String(255), nullable=False)

    content = Column(Text)

    project_id = Column(
        UUID(as_uuid=True),
        ForeignKey("projects.id"),
        nullable=False
    )