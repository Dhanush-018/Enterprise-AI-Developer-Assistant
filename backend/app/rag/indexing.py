from app.rag.chunking import ChunkingService
from app.rag.vector_store import VectorStore


class IndexingService:

    @staticmethod
    def index_document(
        document_id,
        project_id,
        title,
        text,
    ):

        print("=" * 60)
        print("Starting document indexing...")
        print("=" * 60)

        chunks = ChunkingService.split_text(text)

        print(f"Created {len(chunks)} chunks")

        VectorStore.index_document(
            document_id=document_id,
            project_id=project_id,
            title=title,
            chunks=chunks,
        )

        print("Document indexed successfully.")