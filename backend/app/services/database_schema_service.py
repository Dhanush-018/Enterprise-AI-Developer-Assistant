from sqlalchemy import inspect

from app.database.session import engine


def get_database_schema():
    inspector = inspect(engine)

    schema = []

    for table in inspector.get_table_names():
        columns = inspector.get_columns(table)
        foreign_keys = inspector.get_foreign_keys(table)

        schema.append(
            {
                "table": table,
                "columns": [
                    {
                        "name": c["name"],
                        "type": str(c["type"]),
                    }
                    for c in columns
                ],
                "foreign_keys": foreign_keys,
            }
        )

    return schema