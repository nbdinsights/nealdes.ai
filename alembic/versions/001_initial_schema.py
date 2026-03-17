"""Initial schema — contact_submissions and currently_content

Revision ID: 001
Revises:
Create Date: 2026-03-17
"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import INET

revision = "001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # contact_submissions
    op.create_table(
        "contact_submissions",
        sa.Column("id", sa.Integer(), autoincrement=True, nullable=False),
        sa.Column("name", sa.String(100), nullable=False),
        sa.Column("email", sa.String(200), nullable=False),
        sa.Column("message", sa.Text(), nullable=False),
        sa.Column("ip_address", INET(), nullable=True),
        sa.Column(
            "submitted_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("NOW()"),
            nullable=True,
        ),
        sa.Column("emailed", sa.Boolean(), default=False, nullable=True),
        sa.Column("email_error", sa.Text(), nullable=True),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(
        "idx_contact_submissions_submitted_at",
        "contact_submissions",
        ["submitted_at"],
    )
    op.create_index(
        "idx_contact_submissions_email",
        "contact_submissions",
        ["email"],
    )

    # currently_content (single-row table)
    op.create_table(
        "currently_content",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("reading", sa.Text(), nullable=False),
        sa.Column("building", sa.Text(), nullable=False),
        sa.Column("thinking", sa.Text(), nullable=False),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("NOW()"),
            nullable=True,
        ),
        sa.CheckConstraint("id = 1", name="single_row"),
        sa.PrimaryKeyConstraint("id"),
    )

    # Seed currently_content with placeholder values
    op.execute(
        """
        INSERT INTO currently_content (id, reading, building, thinking)
        VALUES (
            1,
            'The Alignment Problem — Brian Christian',
            'nealdes.ai',
            'How agent orchestration becomes the real moat in enterprise AI'
        )
        ON CONFLICT (id) DO NOTHING
        """
    )


def downgrade() -> None:
    op.drop_table("currently_content")
    op.drop_index("idx_contact_submissions_email", table_name="contact_submissions")
    op.drop_index("idx_contact_submissions_submitted_at", table_name="contact_submissions")
    op.drop_table("contact_submissions")
