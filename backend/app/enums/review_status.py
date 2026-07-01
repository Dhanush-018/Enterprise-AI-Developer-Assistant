from enum import Enum


class ReviewStatus(str, Enum):
    PENDING = "Pending"
    APPROVED = "Approved"
    CHANGES_REQUESTED = "Changes Requested"