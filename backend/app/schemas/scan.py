from datetime import datetime
from typing import Any
from pydantic import BaseModel
from app.models.scan import ScanStatus, TargetType

VALID_TOOLS = {"zap", "mobsf", "trivy", "semgrep", "npm_audit", "docker_bench", "hadolint"}

# Suggested tools per target type — frontend can use this to pre-check boxes
SUGGESTED_TOOLS: dict[str, list[str]] = {
    TargetType.web_url:      ["zap"],
    TargetType.github_url:   ["semgrep", "trivy", "npm_audit", "hadolint"],
    TargetType.apk:          ["mobsf"],
    TargetType.ipa:          ["mobsf"],
    TargetType.docker_image: ["trivy", "docker_bench"],
    TargetType.zip:          ["semgrep", "trivy"],
}


class CreateScanRequest(BaseModel):
    target_type: TargetType
    target: str          # URL, repo URL, image name, or uploaded file path
    tools: list[str]


class ScanOut(BaseModel):
    id: int
    user_id: int
    target_type: str
    target: str
    tools: list[str]
    status: str
    celery_task_id: str | None
    created_at: datetime
    completed_at: datetime | None

    model_config = {"from_attributes": True}


class ScanReportOut(BaseModel):
    id: int
    status: str
    results: dict[str, Any] | None

    model_config = {"from_attributes": True}


class ToolSuggestionsOut(BaseModel):
    target_type: str
    suggested_tools: list[str]
    all_tools: list[str]
