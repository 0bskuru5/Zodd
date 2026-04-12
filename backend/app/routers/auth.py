from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User, UserStatus
from app.schemas.auth import (
    LoginRequest,
    RefreshRequest,
    RegisterRequest,
    RegisterResponse,
    TokenResponse,
)
from app.services.auth import (
    authenticate_user,
    create_access_token,
    create_refresh_token,
    decode_refresh_token,
    get_user_by_email,
    register_user,
)

router = APIRouter(prefix="/auth", tags=["auth"])


def _token_response(user: User) -> TokenResponse:
    return TokenResponse(
        access_token=create_access_token(user),
        refresh_token=create_refresh_token(user),
        role=user.role.value,
    )


@router.post("/register", response_model=RegisterResponse, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    if payload.password != payload.confirm_password:
        raise HTTPException(status_code=400, detail="Passwords do not match")

    if get_user_by_email(db, payload.email):
        raise HTTPException(status_code=409, detail="Email already registered")

    user = register_user(
        db,
        full_name=payload.full_name,
        email=payload.email,
        company=payload.company,
        password=payload.password,
    )
    return RegisterResponse(
        message="Registration submitted. Your account is pending approval.",
        email=user.email,
    )


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = authenticate_user(db, payload.email, payload.password)

    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    if user.status == UserStatus.pending:
        raise HTTPException(status_code=403, detail="Account pending approval")

    if user.status == UserStatus.inactive:
        raise HTTPException(status_code=403, detail="Account deactivated. Contact your administrator.")

    if user.status == UserStatus.rejected:
        raise HTTPException(status_code=403, detail="Account registration was rejected.")

    return _token_response(user)


@router.post("/refresh", response_model=TokenResponse)
def refresh(payload: RefreshRequest, db: Session = Depends(get_db)):
    user_id = decode_refresh_token(payload.refresh_token)
    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid or expired refresh token")

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    if user.status != UserStatus.active:
        raise HTTPException(status_code=403, detail="Account is not active")

    return _token_response(user)
