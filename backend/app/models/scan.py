import enum
from datetime import datetime, timezone
from sqlalchemy import DateTime, Enum, ForeignKey, Integer, JSON, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class ScanStatus(str, enum.Enum):
    queued = "queued"
    running = "running"
    completed = "completed"
    failed = "failed"


class TargetType(str, enum.Enum):
    web_url    = "web_url"     # Live web app / API — ZAP
    github_url = "github_url"  # GitHub repo — Semgrep, Trivy, npm audit, hadolint
    apk        = "apk"         # Android APK — MobSF
    ipa        = "ipa"         # iOS IPA — MobSF
    docker_image = "docker_image"  # Docker image name — Trivy, Docker Bench
    zip        = "zip"         # Generic archive — Semgrep, Trivy


class Scan(Base):
    __tablename__ = "scans"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    target_type: Mapped[TargetType] = mapped_column(Enum(TargetType), nullable=False)
    target: Mapped[str] = mapped_column(String(1024), nullable=False)  # URL or file path
    tools: Mapped[list] = mapped_column(JSON, nullable=False)           # ["zap", "trivy", ...]
    status: Mapped[ScanStatus] = mapped_column(Enum(ScanStatus), default=ScanStatus.queued, nullable=False)
    results: Mapped[dict | None] = mapped_column(JSON, nullable=True)   # populated by worker
    celery_task_id: Mapped[str | None] = mapped_column(String(255), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False
    )
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    user: Mapped["User"] = relationship("User", back_populates="scans")

    def __repr__(self) -> str:
        return f"<Scan id={self.id} user_id={self.user_id} status={self.status}>"
