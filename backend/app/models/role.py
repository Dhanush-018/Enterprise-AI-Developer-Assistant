from sqlalchemy import Column, String

from app.models.base import BaseModel


class Role(BaseModel):
    __tablename__ = "roles"

    name = Column(String(100), unique=True, nullable=False)

    description = Column(String(255))