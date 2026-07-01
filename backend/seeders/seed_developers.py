import random

from app.database.session import SessionLocal
from app.models.developer import Developer
from app.models.team import Team
from app.models.user import User

from seeders.config import RECORDS, config

DESIGNATIONS = [
    "Backend Developer",
    "Frontend Developer",
    "Full Stack Developer",
    "DevOps Engineer",
    "QA Engineer",
    "Software Engineer",
    "Senior Software Engineer",
    "Solution Architect",
    "Cloud Engineer",
    "AI Engineer",
]


def seed_developers():
    db = SessionLocal()

    try:

        db.query(Developer).delete()
        db.commit()

        users = db.query(User).all()
        teams = db.query(Team).all()

        if not users:
            print("Users not found.")
            return

        if not teams:
            print("Teams not found.")
            return

        total = min(
            RECORDS[config.mode]["developers"],
            len(users)
        )

        for user in users[:total]:

            developer = Developer(
                full_name=user.full_name,
                email=user.email,
                designation=random.choice(DESIGNATIONS),
                experience_years=str(random.randint(1, 12)),
                is_active=True,
                team_id=random.choice(teams).id,
                user_id=user.id,
            )

            db.add(developer)

        db.commit()

        print(f"{total} developers inserted successfully.")

    finally:
        db.close()


if __name__ == "__main__":
    seed_developers()