from uuid import UUID

from app.services.chunking_service import ChunkingService
from app.services.embedding_service import EmbeddingService
from app.services.chroma_service import ChromaService


class IndexingService:

    @staticmethod
    def index_document(
        document_id: UUID,
        project_id: UUID,
        content: str,
    ):

        chunks = ChunkingService.chunk_text(content)

        for index, chunk in enumerate(chunks):

            embedding = EmbeddingService.generate_embedding(
                chunk
            )

            ChromaService.collection.add(
                ids=[
                    f"{document_id}_{index}"
                ],
                documents=[
                    chunk
                ],
                embeddings=[
                    embedding
                ],
                metadatas=[
                    {
                        "document_id": str(document_id),
                        "project_id": str(project_id),
                        "chunk": index,
                    }
                ],
            )

        return len(chunks)