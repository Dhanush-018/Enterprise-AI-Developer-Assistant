"""Add document table

Revision ID: 9b33c95f56a8
Revises: 62a03d434668
Create Date: 2026-06-30 17:27:42.645152

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '9b33c95f56a8'
down_revision: Union[str, Sequence[str], None] = '62a03d434668'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "documents",
        sa.Column("title", sa.String(length=255), nullable=False),
    )

    op.add_column(
        "documents",
        sa.Column("file_name", sa.String(length=255), nullable=False),
    )

    op.add_column(
        "documents",
        sa.Column("content_type", sa.String(length=100), nullable=False),
    )

    op.drop_column("documents", "file_type")
    op.drop_column("documents", "file_size")
    op.drop_column("documents", "name")
    # ### end Alembic commands ###


def downgrade() -> None:
    op.add_column(
        "documents",
        sa.Column(
            "name",
            sa.VARCHAR(length=255),
            nullable=False,
        ),
    )

    op.add_column(
        "documents",
        sa.Column(
            "file_size",
            sa.INTEGER(),
            nullable=True,
        ),
    )

    op.add_column(
        "documents",
        sa.Column(
            "file_type",
            sa.VARCHAR(length=20),
            nullable=False,
        ),
    )

    op.drop_column("documents", "content_type")
    op.drop_column("documents", "file_name")
    op.drop_column("documents", "title")
