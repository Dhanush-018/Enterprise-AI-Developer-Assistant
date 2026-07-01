from app.database.session import SessionLocal
from app.models.team import Team


def seed_teams():
    db = SessionLocal()

    try:
        if db.query(Team).count() > 0:
            print("Teams already exist. Skipping...")
            return

        teams = [
            Team(name="Platform Engineering", description="Core backend platform team"),
            Team(name="Frontend Engineering", description="React application development"),
            Team(name="AI Engineering", description="RAG and AI development"),
            Team(name="DevOps", description="CI/CD and cloud infrastructure"),
            Team(name="Quality Assurance", description="Testing and automation"),
        ]

        db.add_all(teams)
        db.commit()

        print(f"{len(teams)} teams inserted successfully.")

    finally:
        db.close()


if __name__ == "__main__":
    seed_teams()