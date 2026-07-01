from uuid import UUID

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.database.dependencies import get_db
from app.models.user import User

from app.services.retriever_service import RetrieverService
from app.services.gemini_service import GeminiService
from app.services.database_ai_service import DatabaseAIService
from app.services.chat_history_service import ChatHistoryService

router = APIRouter(
    prefix="/chat",
    tags=["AI Chat"],
)


database_ai = DatabaseAIService()


DATABASE_KEYWORDS = [
    "database",
    "table",
    "tables",
    "schema",
    "column",
    "columns",
    "foreign key",
    "primary key",
    "relationship",
    "relationships",
]


class ChatRequest(BaseModel):
    project_id: UUID
    question: str


@router.post("")
def chat(
    request: ChatRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    question = request.question.lower()

    # ---------------- DATABASE AI ----------------

    if any(keyword in question for keyword in DATABASE_KEYWORDS):

        answer = database_ai.ask(request.question)

        ChatHistoryService.save_chat(
            db=db,
            user_id=current_user.id,
            project_id=request.project_id,
            question=request.question,
            answer=answer,
        )

        return {
            "question": request.question,
            "answer": answer,
            "citations": [],
            "source": "Database Schema",
        }

    # ---------------- PDF RAG ----------------

    results = RetrieverService.retrieve(
        request.question,
        request.project_id,
    )

    context = "\n\n".join(results["documents"][0])

    answer = GeminiService.generate_answer(
        context,
        request.question,
    )

    ChatHistoryService.save_chat(
        db=db,
        user_id=current_user.id,
        project_id=request.project_id,
        question=request.question,
        answer=answer,
    )

    citations = []

    for meta in results["metadatas"][0]:
        citations.append(
            {
                "document": "Enterprise AI Architecture.pdf",
                "title": "Enterprise AI Architecture",
                "chunk": meta["chunk"],
            }
        )

    return {
        "question": request.question,
        "answer": answer,
        "citations": citations,
        "source": "PDF Documents",
    }