from fastapi import FastAPI

from app.core.config import settings
from app.core.exception_handlers import register_exception_handlers

from app.api.health import router as health_router
from app.api.documents import router as document_router
from app.api.chat import router as chat_router
from app.api.database import router as database_router
from app.auth.router import router as auth_router

from app.api.developers import router as developer_router
from app.api.projects import router as project_router
from app.api.repositories import router as repository_router
from app.api.microservices import router as microservice_router
from app.api.documents import router as document_router
from fastapi.middleware.cors import CORSMiddleware
from app.api.database_schema import router as database_schema_router


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="Enterprise-grade AI assistant for software engineers.",
)

register_exception_handlers(app)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(document_router)
app.include_router(chat_router)
app.include_router(database_router)
app.include_router(auth_router)
app.include_router(developer_router)
app.include_router(project_router)
#app.include_router(repository_router)
#app.include_router(microservice_router)
app.include_router(database_schema_router)



@app.get(
    "/",
    tags=["Home"]
)
def home():
    return {
        "message": "Welcome to Enterprise AI Coding & Developer Knowledge Assistant"
    }