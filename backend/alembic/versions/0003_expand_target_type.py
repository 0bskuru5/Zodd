"""expand target_type enum

Revision ID: 0003
Revises: 0002
Create Date: 2026-04-13
"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

revision: str = "0003"
down_revision: Union[str, None] = "0002"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Rename old enum, create new one, migrate, drop old
    op.execute("ALTER TYPE targettype RENAME TO targettype_old")
    op.execute("""
        CREATE TYPE targettype AS ENUM (
            'web_url', 'github_url', 'apk', 'ipa', 'docker_image', 'zip'
        )
    """)
    op.execute("""
        ALTER TABLE scans
        ALTER COLUMN target_type TYPE targettype
        USING CASE target_type::text
            WHEN 'url'  THEN 'web_url'::targettype
            WHEN 'file' THEN 'zip'::targettype
            ELSE 'web_url'::targettype
        END
    """)
    op.execute("DROP TYPE targettype_old")


def downgrade() -> None:
    op.execute("ALTER TYPE targettype RENAME TO targettype_new")
    op.execute("CREATE TYPE targettype AS ENUM ('url', 'file')")
    op.execute("""
        ALTER TABLE scans
        ALTER COLUMN target_type TYPE targettype
        USING 'url'::targettype
    """)
    op.execute("DROP TYPE targettype_new")
