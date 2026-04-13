from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies import require_admin
from app.models.user import User, UserRole, UserStatus
from app.schemas.admin import (
    PendingUserOut,
    RejectRequest,
    ResetPasswordRequest,
    StatusUpdateRequest,
    UserOut,
)
from app.services.auth import hash_password

router = APIRouter(prefix="/admin", tags=["admin"])


# ── Pending approvals ────────────────────────────────────────────────────────

@router.get("/pending", response_model=list[PendingUserOut])
def list_pending(db: Session = Depends(get_db), _=Depends(require_admin)):
    return db.query(User).filter(User.status == UserStatus.pending).all()


@router.post("/pending/{user_id}/approve", response_model=UserOut)
def approve_user(user_id: int, db: Session = Depends(get_db), _=Depends(require_admin)):
    user = _get_user_or_404(db, user_id)
    if user.status != UserStatus.pending:
        raise HTTPException(status_code=400, detail="User is not pending approval")
    user.status = UserStatus.active
    user.role = UserRole.tester
    user.rejection_reason = None
    db.commit()
    db.refresh(user)
    return user


@router.post("/pending/{user_id}/reject", response_model=UserOut)
def reject_user(user_id: int, payload: RejectRequest, db: Session = Depends(get_db), _=Depends(require_admin)):
    user = _get_user_or_404(db, user_id)
    if user.status != UserStatus.pending:
        raise HTTPException(status_code=400, detail="User is not pending approval")
    user.status = UserStatus.rejected
    user.rejection_reason = payload.reason
    db.commit()
    db.refresh(user)
    return user


# ── User management ──────────────────────────────────────────────────────────

@router.get("/users", response_model=list[UserOut])
def list_users(db: Session = Depends(get_db), _=Depends(require_admin)):
    return db.query(User).all()


@router.get("/users/{user_id}", response_model=UserOut)
def get_user(user_id: int, db: Session = Depends(get_db), _=Depends(require_admin)):
    return _get_user_or_404(db, user_id)


@router.put("/users/{user_id}/status", response_model=UserOut)
def update_status(user_id: int, payload: StatusUpdateRequest, db: Session = Depends(get_db), _=Depends(require_admin)):
    user = _get_user_or_404(db, user_id)
    user.status = UserStatus.active if payload.active else UserStatus.inactive
    db.commit()
    db.refresh(user)
    return user


@router.put("/users/{user_id}/reset-password")
def reset_password(user_id: int, payload: ResetPasswordRequest, db: Session = Depends(get_db), _=Depends(require_admin)):
    user = _get_user_or_404(db, user_id)
    user.hashed_password = hash_password(payload.new_password)
    db.commit()
    return {"message": "Password reset successfully"}


@router.delete("/users/{user_id}")
def delete_user(user_id: int, db: Session = Depends(get_db), admin=Depends(require_admin)):
    if user_id == admin.id:
        raise HTTPException(status_code=400, detail="Cannot delete your own account")
    user = _get_user_or_404(db, user_id)
    db.delete(user)
    db.commit()
    return {"message": "User deleted"}


# ── System health ─────────────────────────────────────────────────────────────

@router.get("/system/health")
def system_health(_=Depends(require_admin)):
    # Placeholder — wire up real checks when integrating tools
    return {
        "postgres": "healthy",
        "redis": "healthy",
        "zap": "unknown",
        "mobsf": "unknown",
    }


# ── Helpers ───────────────────────────────────────────────────────────────────

def _get_user_or_404(db: Session, user_id: int) -> User:
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user
