import chromadb

from app.rag.embedding import EmbeddingService


class VectorStore:

    client = chromadb.PersistentClient(path="./chroma_db")

    collection = client.get_or_create_collection(
        name="enterprise_documents"
    )

    @classmethod
    def index_document(
        cls,
        document_id,
        project_id,
        title,
        chunks,
    ):

        embeddings = EmbeddingService.embed_documents(chunks)

        ids = []

        metadatas = []

        for i, chunk in enumerate(chunks):

            ids.append(f"{document_id}_{i}")

            metadatas.append(
                {
                    "document_id": str(document_id),
                    "project_id": str(project_id),
                    "title": title,
                    "chunk": i,
                }
            )

        cls.collection.add(
            ids=ids,
            documents=chunks,
            embeddings=embeddings,
            metadatas=metadatas,
        )

        print(f"Indexed {len(chunks)} chunks.")