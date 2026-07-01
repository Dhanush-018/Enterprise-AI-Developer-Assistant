from sqlalchemy import Column, ForeignKey, Integer, String
from sqlalchemy.dialects.postgresql import UUID

from app.models.base import BaseModel


class EmbeddingMetadata(BaseModel):
    __tablename__ = "embeddings_metadata"

    chunk_id = Column(String(100), unique=True, nullable=False)

    document_name = Column(String(255), nullable=False)

    chunk_index = Column(Integer, nullable=False)

    vector_store = Column(String(100), default="chromadb")

    project_id = Column(
        UUID(as_uuid=True),
        ForeignKey("projects.id"),
        nullable=False
    )