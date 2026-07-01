from sqlalchemy import Column, ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class Microservice(BaseModel):
    __tablename__ = "microservices"

    name = Column(
        String(150),
        nullable=False
    )

    description = Column(
        String(500)
    )

    repository_id = Column(
        UUID(as_uuid=True),
        ForeignKey("repositories.id"),
        nullable=False
    )