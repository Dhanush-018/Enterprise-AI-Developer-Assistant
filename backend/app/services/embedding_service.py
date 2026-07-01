from sentence_transformers import SentenceTransformer


class EmbeddingService:

    model = SentenceTransformer(
        "BAAI/bge-small-en-v1.5"
    )

    @staticmethod
    def generate_embedding(text: str):

        embedding = EmbeddingService.model.encode(
            text,
            normalize_embeddings=True,
        )

        return embedding.tolist()