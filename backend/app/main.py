from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy.exc import OperationalError
import time

from app.database import Base, engine
from app.routes import auth_routes, ai_routes


# wait for postgres
while True:
    try:
        Base.metadata.create_all(bind=engine)
        break

    except OperationalError:
        print("Waiting for PostgreSQL...")
        time.sleep(2)


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router, prefix="/auth")
app.include_router(ai_routes.router, prefix="/ai")


@app.get("/")
def home():
    return {"message": "Secure AI Platform Running"}
