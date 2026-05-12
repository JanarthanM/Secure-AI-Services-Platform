from fastapi import APIRouter, Depends, Header, HTTPException, Request
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.auth import verify_token
from app.models import AuditLog

router = APIRouter()


def get_db():
    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


@router.get("/predict")
def predict(
    request: Request,
    authorization: str = Header(None),
    db: Session = Depends(get_db)
):

    if not authorization:
        raise HTTPException(status_code=401, detail="Missing token")

    token = authorization.split(" ")[1]

    payload = verify_token(token)

    username = payload.get("sub")

    ip_address = request.client.host

    log = AuditLog(
        username=username,
        endpoint="/predict",
        ip_address=ip_address
    )

    db.add(log)
    db.commit()

    return {
        "prediction": "AI prediction result",
        "user": username
    }
