from datetime import datetime
from uuid import UUID

from pydantic import BaseModel
from pydantic import ConfigDict


class MicroserviceBase(BaseModel):
    name: str
    description: str | None = None
    repository_id: UUID


class MicroserviceCreate(MicroserviceBase):
    pass


class MicroserviceUpdate(BaseModel):
    name: str | None = None
    description: str | None = None
    repository_id: UUID | None = None


class MicroserviceResponse(MicroserviceBase):
    id: UUID
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )