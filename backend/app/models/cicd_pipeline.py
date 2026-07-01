from sqlalchemy import Column, ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class CICDPipeline(BaseModel):
    __tablename__ = "cicd_pipelines"

    pipeline_name = Column(String(150), nullable=False)

    tool = Column(String(100))

    status = Column(String(50))

    project_id = Column(
        UUID(as_uuid=True),
        ForeignKey("projects.id"),
        nullable=False
    )