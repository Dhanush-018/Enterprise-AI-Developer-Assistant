from faker import Faker

from seeders.utils.company import EMAIL_DOMAIN

fake = Faker()


def generate_name():
    return fake.name()


def generate_username(name: str):
    return (
        name.lower()
        .replace(".", "")
        .replace("'", "")
        .replace(" ", ".")
    )


def generate_company_email(username: str):
    return f"{username}@{EMAIL_DOMAIN}"