from app.database.session import SessionLocal
from app.models.role import Role


def seed_roles():
    db = SessionLocal()

    try:
        if db.query(Role).count() > 0:
            print("Roles already exist. Skipping...")
            return

        roles = [
            Role(
                name="Super Admin",
                description="Full system access"
            ),
            Role(
                name="Admin",
                description="Application administrator"
            ),
            Role(
                name="Project Manager",
                description="Manages enterprise projects"
            ),
            Role(
                name="Team Lead",
                description="Leads development teams"
            ),
            Role(
                name="Developer",
                description="Software developer"
            ),
            Role(
                name="QA Engineer",
                description="Quality assurance engineer"
            ),
            Role(
                name="Viewer",
                description="Read-only access"
            ),
        ]

        db.add_all(roles)
        db.commit()

        print(f"{len(roles)} roles inserted successfully.")

    finally:
        db.close()


if __name__ == "__main__":
    seed_roles()