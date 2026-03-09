from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db

router = APIRouter()


@router.post("/signup")
async def signup():
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("/login")
async def login():
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("/logout")
async def logout():
    raise HTTPException(status_code=501, detail="Not implemented")


@router.get("/me")
async def get_current_user():
    raise HTTPException(status_code=501, detail="Not implemented")
