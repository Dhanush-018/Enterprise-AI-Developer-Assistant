from dataclasses import dataclass


@dataclass
class SeederConfig:
    mode: str = "development"


config = SeederConfig()


RECORDS = {
    "development": {
        "users": 20,
        "developers": 15,
        "projects": 10,
        "repositories": 20,
        "documents": 50,
        "source_files": 100,
        "apis": 50,
        "tasks": 100,
        "bugs": 50,
        "chat_history": 100,
    },

    "enterprise": {
        "users": 200,
        "developers": 150,
        "projects": 50,
        "repositories": 120,
        "documents": 8000,
        "source_files": 20000,
        "apis": 3500,
        "tasks": 9000,
        "bugs": 6000,
        "chat_history": 12000,
    }
}