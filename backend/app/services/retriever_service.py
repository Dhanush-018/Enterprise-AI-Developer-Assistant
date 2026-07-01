from uuid import UUID

from app.services.embedding_service import EmbeddingService
from app.services.chroma_service import ChromaService


class RetrieverService:

    @staticmethod
    def retrieve(
        question: str,
        project_id: UUID,
        top_k: int = 3,
    ):

        embedding = EmbeddingService.generate_embedding(
            question
        )

        results = ChromaService.collection.query(
            query_embeddings=[embedding],
            n_results=top_k,
            where={
                "project_id": str(project_id)
            },
            include=[
                "documents",
                "metadatas",
                "distances",
            ],
        )

        return results