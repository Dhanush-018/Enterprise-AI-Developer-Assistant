from sentence_transformers import SentenceTransformer


class EmbeddingService:

    model = SentenceTransformer("BAAI/bge-small-en-v1.5")

    @classmethod
    def embed_documents(cls, chunks):
        return cls.model.encode(chunks).tolist()

    @classmethod
    def embed_query(cls, query):
        return cls.model.encode(query).tolist()
        