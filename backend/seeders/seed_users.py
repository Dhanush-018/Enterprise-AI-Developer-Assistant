import random

from app.database.session import SessionLocal
from app.models.role import Role
from app.models.user import User
from app.models.user_role import UserRole

from seeders.config import RECORDS, config
from seeders.utils.faker_utils import (
    generate_company_email,
    generate_name,
    generate_username,
)
from seeders.utils.passwords import hash_default_password


def seed_users():
    db = SessionLocal()

    try:

        if db.query(User).count() > 0:
            print("Users already exist. Skipping...")
            return

        role_list = db.query(Role).all()

        if not role_list:
            print("No roles found. Seed roles first.")
            return

        password_hash = hash_default_password()

        total_users = RECORDS[config.mode]["users"]

        users_created = 0

        while users_created < total_users:

            full_name = generate_name()

            username = generate_username(full_name)

            email = generate_company_email(username)

            if db.query(User).filter(User.email == email).first():
                continue
            employee_id = f"EMP{users_created + 1:04d}"
            user = User(
                username=username,
                 full_name=full_name,
                employee_id=employee_id,
                email=email,
                password_hash=password_hash,
                 is_active=True
                 )

            db.add(user)
            db.flush()

            role = random.choice(role_list)

            db.add(
                UserRole(
                    user_id=user.id,
                    role_id=role.id
                )
            )

            users_created += 1

        db.commit()

        print(f"{users_created} users inserted successfully.")

    finally:
        db.close()


if __name__ == "__main__":
    seed_users()