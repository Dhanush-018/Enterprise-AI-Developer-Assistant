from fastapi import FastAPI
from fastapi import Request
from fastapi.responses import JSONResponse

from app.exceptions.duplicate import DuplicateResourceError
from app.exceptions.not_found import ResourceNotFoundError
from app.exceptions.business import BusinessRuleViolationError


def register_exception_handlers(app: FastAPI):

    @app.exception_handler(DuplicateResourceError)
    async def duplicate_resource_handler(
        request: Request,
        exc: DuplicateResourceError,
    ):
        return JSONResponse(
            status_code=409,
            content={
                "detail": str(exc),
            },
        )

    @app.exception_handler(ResourceNotFoundError)
    async def resource_not_found_handler(
        request: Request,
        exc: ResourceNotFoundError,
    ):
        return JSONResponse(
            status_code=404,
            content={
                "detail": str(exc),
            },
        )

    @app.exception_handler(BusinessRuleViolationError)
    async def business_rule_handler(
        request: Request,
        exc: BusinessRuleViolationError,
    ):
        return JSONResponse(
            status_code=400,
            content={
                "detail": str(exc),
            },
        )