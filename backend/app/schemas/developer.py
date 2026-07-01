from datetime import datetime
from uuid import UUID

from pydantic import BaseModel
from pydantic import ConfigDict
from pydantic import EmailStr


class DeveloperBase(BaseModel):
    full_name: str
    email: EmailStr
    designation: str | None = None
    experience_years: str | None = None
    is_active: bool = True
    team_id: UUID | None = None
    user_id: UUID | None = None


class DeveloperCreate(DeveloperBase):
    pass


class DeveloperUpdate(BaseModel):
    full_name: str | None = None
    email: EmailStr | None = None
    designation: str | None = None
    experience_years: str | None = None
    is_active: bool | None = None
    team_id: UUID | None = None
    user_id: UUID | None = None


class DeveloperResponse(DeveloperBase):
    id: UUID
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)