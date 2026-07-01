from datetime import datetime
from uuid import UUID

from pydantic import BaseModel
from pydantic import ConfigDict


class RepositoryBase(BaseModel):
    name: str
    github_url: str | None = None
    branch: str | None = None
    project_id: UUID


class RepositoryCreate(RepositoryBase):
    pass


class RepositoryUpdate(BaseModel):
    name: str | None = None
    github_url: str | None = None
    branch: str | None = None
    project_id: UUID | None = None


class RepositoryResponse(RepositoryBase):
    id: UUID
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )