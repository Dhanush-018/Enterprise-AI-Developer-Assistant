from sqlalchemy import Column, ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class API(BaseModel):
    __tablename__ = "apis"

    name = Column(String(255), nullable=False)

    endpoint = Column(String(255), nullable=False)

    method = Column(String(20))

    description = Column(Text)

    project_id = Column(
        UUID(as_uuid=True),
        ForeignKey("projects.id"),
        nullable=False
    )