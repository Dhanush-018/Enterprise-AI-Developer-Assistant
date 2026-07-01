from sqlalchemy import Column, Date, String

from app.models.base import BaseModel


class Project(BaseModel):
    __tablename__ = "projects"

    name = Column(String(150), unique=True, nullable=False)

    description = Column(String(500))

    status = Column(String(50))

    start_date = Column(Date)

    end_date = Column(Date)