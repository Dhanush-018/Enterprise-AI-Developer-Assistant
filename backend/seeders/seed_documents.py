import random

from app.database.session import SessionLocal
from app.models.document import Document
from app.models.project import Project

from seeders.config import RECORDS, config

DOCUMENT_TITLES = [
    "Enterprise Architecture",
    "API Specification",
    "Developer Guide",
    "Deployment Guide",
    "Coding Standards",
    "Authentication Design",
    "Database Schema",
    "Microservices Overview",
    "Release Notes",
    "Sprint Planning",
    "Security Guidelines",
    "User Manual",
    "Integration Guide",
    "DevOps Pipeline",
    "System Design",
]


def seed_documents():
    db = SessionLocal()

    try:

        db.query(Document).delete()
        db.commit()

        projects = db.query(Project).all()

        if not projects:
            print("No projects found. Seed projects first.")
            return

        total = RECORDS[config.mode]["documents"]

        for i in range(total):

            title = random.choice(DOCUMENT_TITLES)

            document = Document(
                title=title,
                file_name=f"{title.replace(' ', '_')}_{i+1}.pdf",
                file_path=f"/uploads/{title.replace(' ', '_')}_{i+1}.pdf",
                content_type="application/pdf",
                project_id=random.choice(projects).id,
                content=f"This is sample content for {title}.",
            )

            db.add(document)

        db.commit()

        print(f"{total} documents inserted successfully.")

    finally:
        db.close()


if __name__ == "__main__":
    seed_documents()