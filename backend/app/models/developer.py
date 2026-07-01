from sqlalchemy import Boolean
from sqlalchemy import Column
from sqlalchemy import ForeignKey
from sqlalchemy import String
from sqlalchemy.dialects.postgresql import UUID


from app.models.base import BaseModel


class Developer(BaseModel):
    __tablename__ = "developers"

    full_name = Column(String(150), nullable=False)

    email = Column(String(255), unique=True, nullable=False)

    designation = Column(String(100))

    experience_years = Column(String(20))

    is_active = Column(Boolean, default=True)

    team_id = Column(
        UUID(as_uuid=True),
        ForeignKey("teams.id")
    )

    user_id = Column(
        UUID(as_uuid=True),
        ForeignKey("users.id")
    )