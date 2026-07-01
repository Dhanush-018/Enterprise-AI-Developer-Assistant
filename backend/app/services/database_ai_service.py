import json

from google import genai

from app.core.config import settings
from app.services.database_schema_service import get_database_schema

client = genai.Client(
    api_key=settings.GEMINI_API_KEY
)


class DatabaseAIService:

    def ask(self, question: str):

        schema = get_database_schema()

        prompt = f"""
You are an Enterprise Database Assistant.

Use ONLY the database schema below.

Database Schema

{json.dumps(schema, indent=2)}

Answer the user's question.

Question:
{question}
"""

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
        )

        return response.text