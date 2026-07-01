from datetime import datetime
from uuid import UUID

from pydantic import BaseModel
from pydantic import ConfigDict


class DocumentResponse(BaseModel):
    id: UUID
    title: str
    file_name: str
    file_path: str
    content_type: str
    project_id: UUID
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )