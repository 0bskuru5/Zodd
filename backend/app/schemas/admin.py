from datetime import datetime
from pydantic import BaseModel


class UserOut(BaseModel):
    id: int
    full_name: str
    email: str
    company: str | None
    role: str
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}


class PendingUserOut(BaseModel):
    id: int
    full_name: str
    email: str
    company: str | None
    created_at: datetime

    model_config = {"from_attributes": True}


class RejectRequest(BaseModel):
    reason: str


class ResetPasswordRequest(BaseModel):
    new_password: str


class StatusUpdateRequest(BaseModel):
    active: bool
