from google import genai

from app.core.config import settings


client = genai.Client(
    api_key=settings.GEMINI_API_KEY
)


class GeminiService:

    @staticmethod
    def generate_answer(
        context: str,
        question: str,
    ):

        prompt = f"""
You are an Enterprise AI Coding & Developer Knowledge Assistant.

Rules:
- Answer ONLY using the provided context.
- Never make up information.
- If the answer is unavailable, reply:
  "I couldn't find that information in the uploaded documents."
- Keep answers professional and concise.
- Use bullet points whenever appropriate.
- End the response with:
  "Source: Uploaded Project Documents"

Context:
{context}

Question:
{question}
"""

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
        )

        return response.text