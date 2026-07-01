from sqlalchemy import Column, DateTime, ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class Deployment(BaseModel):
    __tablename__ = "deployments"

    environment = Column(String(50), nullable=False)

    deployed_at = Column(DateTime)

    status = Column(String(50))

    project_id = Column(
        UUID(as_uuid=True),
        ForeignKey("projects.id"),
        nullable=False
    )

    release_id = Column(
        UUID(as_uuid=True),
        ForeignKey("releases.id"),
        nullable=False
    )