import chromadb


class ChromaService:

    client = chromadb.PersistentClient(
        path="./chroma_db"
    )

    collection = client.get_or_create_collection(
        name="enterprise_documents"
    )

    @staticmethod
    def add_document(
        document_id: str,
        text: str,
        embedding: list,
    ):
        ChromaService.collection.add(
            ids=[document_id],
            documents=[text],
            embeddings=[embedding],
        )

    @staticmethod
    def search(
        embedding: list,
        top_k: int = 3,
    ):
        return ChromaService.collection.query(
            query_embeddings=[embedding],
            n_results=top_k,
        )