from sqlalchemy import Column, ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class DatabaseTable(BaseModel):
    __tablename__ = "database_tables"

    table_name = Column(String(255), nullable=False)

    schema_name = Column(String(100))

    project_id = Column(
        UUID(as_uuid=True),
        ForeignKey("projects.id"),
        nullable=False
    )