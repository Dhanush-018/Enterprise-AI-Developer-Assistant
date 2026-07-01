from app.auth.password import hash_password

from seeders.utils.company import DEFAULT_PASSWORD


def hash_default_password():
    return hash_password(DEFAULT_PASSWORD)