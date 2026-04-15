from datetime import datetime
from pydantic import BaseModel, EmailStr


class ProfileOut(BaseModel):
    id: int
    full_name: str
    email: str
    company: str | None
    role: str
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}


class UpdateProfileRequest(BaseModel):
    full_name: str | None = None
    email: EmailStr | None = None
    company: str | None = None


class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str
    confirm_password: str
