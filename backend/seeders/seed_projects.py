import random
from datetime import date, timedelta

from app.database.session import SessionLocal
from app.models.project import Project

from seeders.config import RECORDS, config

PROJECT_NAMES = [
    "Enterprise AI Assistant",
    "Supply Chain X",
    "Hospital ERP",
    "Banking Platform",
    "Retail Analytics",
    "Insurance Portal",
    "HR Management System",
    "CRM Platform",
    "IoT Monitoring",
    "E-Commerce Platform",
]

STATUSES = [
    "Planning",
    "Active",
    "Completed",
    "On Hold",
]


def seed_projects():
    db = SessionLocal()

    try:

        if db.query(Project).count() > 0:
            print("Projects already exist. Skipping...")
            return

        total_projects = RECORDS[config.mode]["projects"]

        for i in range(total_projects):

            start = date.today() - timedelta(days=random.randint(30, 500))

            end = start + timedelta(days=random.randint(90, 365))

            project = Project(
                name=PROJECT_NAMES[i % len(PROJECT_NAMES)],
                description=f"Enterprise software project for {PROJECT_NAMES[i % len(PROJECT_NAMES)]}.",
                status=random.choice(STATUSES),
                start_date=start,
                end_date=end,
            )

            db.add(project)

        db.commit()

        print(f"{total_projects} projects inserted successfully.")

    finally:
        db.close()


if __name__ == "__main__":
    seed_projects()