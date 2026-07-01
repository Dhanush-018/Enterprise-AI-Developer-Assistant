from enum import Enum


class ProjectStatus(str, Enum):
    PLANNING = "Planning"
    IN_PROGRESS = "In Progress"
    TESTING = "Testing"
    DEPLOYED = "Deployed"
    COMPLETED = "Completed"