from fastapi import FastAPI

from routers.auth import router as auth_router

app = FastAPI(
    title="Personal Auth System API",
    description="Personal integrated signup and login API",
)

app.include_router(auth_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to Personal Auth System API"
    }
