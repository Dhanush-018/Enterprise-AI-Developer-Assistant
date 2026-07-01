"""Add document content

Revision ID: 3f5d2e7be27e
Revises: 9b33c95f56a8
Create Date: 2026-06-30 18:04:20.291079

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '3f5d2e7be27e'
down_revision: Union[str, Sequence[str], None] = '9b33c95f56a8'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "documents",
        sa.Column(
            "content",
            sa.Text(),
            nullable=True,
        ),
    )


def downgrade() -> None:
    op.drop_column(
        "documents",
        "content",
    )