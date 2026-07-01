import argparse

from seeders.config import config

from seeders.seed_roles import seed_roles
from seeders.seed_teams import seed_teams
from seeders.seed_users import seed_users
from seeders.seed_projects import seed_projects
from seeders.seed_developers import seed_developers
from seeders.seed_documents import seed_documents


def main():
    parser = argparse.ArgumentParser(
        description="Enterprise AI Assistant Database Seeder"
    )

    parser.add_argument(
        "--mode",
        default="development",
        choices=["development", "enterprise"],
        help="Choose seeding mode"
    )

    args = parser.parse_args()

    config.mode = args.mode

    print("=" * 60)
    print("Enterprise AI Assistant Seeder")
    print("=" * 60)
    print(f"Mode : {config.mode}")
    print("=" * 60)

    # Seed in dependency order
    seed_roles()
    seed_teams()
    seed_users()
    seed_projects()
    seed_developers()
    seed_documents()

    print("=" * 60)
    print("Seeding Completed Successfully")
    print("=" * 60)


if __name__ == "__main__":
    main()