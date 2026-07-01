from uuid import UUID

from sqlalchemy.orm import Session

from app.models.project import Project
from app.schemas.project import ProjectCreate
from app.schemas.project import ProjectUpdate
from app.exceptions.duplicate import DuplicateResourceError


class ProjectService:

    @staticmethod
    def create(
        db: Session,
        project: ProjectCreate,
    ) -> Project:

        existing_project = (
            db.query(Project)
            .filter(Project.name == project.name)
            .first()
        )

        if existing_project:
            raise DuplicateResourceError(
                "Project name already exists."
            )

        db_project = Project(
            **project.model_dump()
        )

        db.add(db_project)
        db.commit()
        db.refresh(db_project)

        return db_project

    @staticmethod
    def get_all(
        db: Session,
    ) -> list[Project]:

        return (
            db.query(Project)
            .order_by(Project.name)
            .all()
        )

    @staticmethod
    def get_by_id(
        db: Session,
        project_id: UUID,
    ) -> Project | None:

        return (
            db.query(Project)
            .filter(Project.id == project_id)
            .first()
        )

    @staticmethod
    def update(
        db: Session,
        project_id: UUID,
        project: ProjectUpdate,
    ) -> Project | None:

        db_project = (
            db.query(Project)
            .filter(Project.id == project_id)
            .first()
        )

        if db_project is None:
            return None

        update_data = project.model_dump(exclude_unset=True)

        for field, value in update_data.items():
            setattr(db_project, field, value)

        db.commit()
        db.refresh(db_project)

        return db_project

    @staticmethod
    def delete(
        db: Session,
        project_id: UUID,
    ) -> bool:

        db_project = (
            db.query(Project)
            .filter(Project.id == project_id)
            .first()
        )

        if db_project is None:
            return False

        db.delete(db_project)
        db.commit()

        return True