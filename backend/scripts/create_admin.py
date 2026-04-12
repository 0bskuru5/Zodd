#!/usr/bin/env python3
"""
Create a Super Admin user.

Usage (inside the container):
    python scripts/create_admin.py

Or from the host:
    docker compose exec backend python scripts/create_admin.py
"""
import os
import sys

# Ensure app package is importable
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from app.database import SessionLocal
from app.models.user import User, UserRole, UserStatus
from app.services.auth import hash_password, get_user_by_email


def main():
    email = input("Admin email: ").strip()
    full_name = input("Full name: ").strip()
    password = input("Password: ").strip()

    if not email or not password:
        print("Email and password are required.")
        sys.exit(1)

    db = SessionLocal()
    try:
        if get_user_by_email(db, email):
            print(f"User {email} already exists.")
            sys.exit(1)

        admin = User(
            full_name=full_name,
            email=email,
            company=None,
            hashed_password=hash_password(password),
            role=UserRole.super_admin,
            status=UserStatus.active,
        )
        db.add(admin)
        db.commit()
        print(f"Super Admin created: {email}")
    finally:
        db.close()


if __name__ == "__main__":
    main()
