from sqlalchemy import Column, String

from app.models.base import BaseModel


class Team(BaseModel):
    __tablename__ = "teams"

    name = Column(String(100), unique=True, nullable=False)

    description = Column(String(255))