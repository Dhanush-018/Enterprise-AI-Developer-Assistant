from app.database.session import SessionLocal


class BaseSeeder:

    def __init__(self):
        self.db = SessionLocal()

    def commit(self):
        self.db.commit()

    def rollback(self):
        self.db.rollback()

    def close(self):
        self.db.close()

    def flush(self):
        self.db.flush()

    def add(self, obj):
        self.db.add(obj)

    def add_all(self, objects):
        self.db.add_all(objects)

    def count(self, model):
        return self.db.query(model).count()

    def query(self, model):
        return self.db.query(model)