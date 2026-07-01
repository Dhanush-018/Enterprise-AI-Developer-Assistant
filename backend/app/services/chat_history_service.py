from uuid import UUID

from sqlalchemy.orm import Session

from app.models.chat_history import ChatHistory


class ChatHistoryService:

    @staticmethod
    def save_chat(
        db: Session,
        user_id: UUID,
        project_id: UUID,
        question: str,
        answer: str,
    ):

        chat = ChatHistory(
            user_id=user_id,
            project_id=project_id,
            question=question,
            answer=answer,
        )

        db.add(chat)
        db.commit()
        db.refresh(chat)

        return chat

    @staticmethod
    def get_project_history(
        db: Session,
        project_id: UUID,
    ):

        return (
            db.query(ChatHistory)
            .filter(
                ChatHistory.project_id == project_id
            )
            .order_by(
                ChatHistory.created_at.desc()
            )
            .all()
        )