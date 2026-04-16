import os
import uuid
from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies import get_current_user
from app.models.scan import Scan, ScanStatus, TargetType
from app.models.user import User, UserRole
from app.schemas.scan import (
    CreateScanRequest,
    ScanOut,
    ScanReportOut,
    ToolSuggestionsOut,
    VALID_TOOLS,
    SUGGESTED_TOOLS,
)
from app.tasks import run_scan

router = APIRouter(prefix="/scans", tags=["scans"])

UPLOADS_DIR = "/app/uploads"
ALLOWED_EXTENSIONS = {".apk", ".ipa", ".zip", ".tar.gz"}


# ── Tool suggestions ──────────────────────────────────────────────────────────

@router.get("/tools", response_model=dict)
def get_tool_suggestions():
    """Returns suggested tools per target type — useful for frontend pre-selection."""
    return {
        "target_types": [t.value for t in TargetType],
        "all_tools": sorted(VALID_TOOLS),
        "suggestions": {k.value: v for k, v in SUGGESTED_TOOLS.items()},
    }


# ── File upload ───────────────────────────────────────────────────────────────

@router.post("/upload", response_model=ScanOut, status_code=status.HTTP_201_CREATED)
async def upload_and_scan(
    file: UploadFile = File(...),
    tools: str = Form(...),  # comma-separated: "mobsf,trivy"
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # Validate extension
    filename = file.filename or ""
    ext = _get_extension(filename)
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type '{ext}'. Allowed: {sorted(ALLOWED_EXTENSIONS)}",
        )

    # Determine target type from extension
    target_type = _ext_to_target_type(ext)

    # Parse and validate tools
    tool_list = [t.strip() for t in tools.split(",") if t.strip()]
    _validate_tools(tool_list)

    # Save file
    os.makedirs(UPLOADS_DIR, exist_ok=True)
    safe_name = f"{uuid.uuid4().hex}_{filename}"
    file_path = os.path.join(UPLOADS_DIR, safe_name)
    with open(file_path, "wb") as f:
        content = await file.read()
        f.write(content)

    return _create_and_dispatch(db, current_user, target_type, file_path, tool_list)


# ── URL / repo scan ───────────────────────────────────────────────────────────

@router.post("", response_model=ScanOut, status_code=status.HTTP_201_CREATED)
def create_scan(
    payload: CreateScanRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    _validate_tools(payload.tools)
    return _create_and_dispatch(db, current_user, payload.target_type, payload.target, payload.tools)


# ── List / get / report / delete ──────────────────────────────────────────────

@router.get("", response_model=list[ScanOut])
def list_scans(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    query = db.query(Scan)
    if current_user.role != UserRole.super_admin:
        query = query.filter(Scan.user_id == current_user.id)
    return query.order_by(Scan.created_at.desc()).all()


@router.get("/{scan_id}", response_model=ScanOut)
def get_scan(scan_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    scan = _get_scan_or_404(db, scan_id)
    _check_ownership(scan, current_user)
    return scan


@router.get("/{scan_id}/report", response_model=ScanReportOut)
def get_report(scan_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    scan = _get_scan_or_404(db, scan_id)
    _check_ownership(scan, current_user)
    if scan.status not in (ScanStatus.completed, ScanStatus.failed):
        raise HTTPException(status_code=400, detail="Scan is not yet complete")
    return scan


@router.delete("/{scan_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_scan(scan_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    scan = _get_scan_or_404(db, scan_id)
    _check_ownership(scan, current_user)
    db.delete(scan)
    db.commit()


# ── Helpers ───────────────────────────────────────────────────────────────────

def _create_and_dispatch(db: Session, user: User, target_type: TargetType, target: str, tools: list[str]) -> Scan:
    scan = Scan(
        user_id=user.id,
        target_type=target_type,
        target=target,
        tools=tools,
        status=ScanStatus.queued,
    )
    db.add(scan)
    db.commit()
    db.refresh(scan)

    task = run_scan.delay(str(scan.id), scan.target, scan.tools)
    scan.celery_task_id = task.id
    scan.status = ScanStatus.running
    db.commit()
    db.refresh(scan)
    return scan


def _validate_tools(tools: list[str]):
    if not tools:
        raise HTTPException(status_code=400, detail="At least one tool must be selected")
    invalid = set(tools) - VALID_TOOLS
    if invalid:
        raise HTTPException(status_code=400, detail=f"Unknown tools: {sorted(invalid)}")


def _get_scan_or_404(db: Session, scan_id: int) -> Scan:
    scan = db.query(Scan).filter(Scan.id == scan_id).first()
    if not scan:
        raise HTTPException(status_code=404, detail="Scan not found")
    return scan


def _check_ownership(scan: Scan, user: User):
    if user.role != UserRole.super_admin and scan.user_id != user.id:
        raise HTTPException(status_code=403, detail="Access denied")


def _get_extension(filename: str) -> str:
    if filename.endswith(".tar.gz"):
        return ".tar.gz"
    return os.path.splitext(filename)[1].lower()


def _ext_to_target_type(ext: str) -> TargetType:
    return {
        ".apk": TargetType.apk,
        ".ipa": TargetType.ipa,
        ".zip": TargetType.zip,
        ".tar.gz": TargetType.zip,
    }.get(ext, TargetType.zip)
