from fastapi import APIRouter, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db

router = APIRouter()


@router.get("")
async def list_projects():
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("")
async def create_project():
    raise HTTPException(status_code=501, detail="Not implemented")


@router.get("/{project_id}")
async def get_project(project_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.put("/{project_id}")
async def update_project(project_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.delete("/{project_id}")
async def delete_project(project_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("/{project_id}/members")
async def add_project_member(project_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.delete("/{project_id}/members/{user_id}")
async def remove_project_member(project_id: str, user_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.get("/{project_id}/sources")
async def list_project_sources(project_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.get("/{project_id}/themes")
async def list_project_themes(project_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("/{project_id}/themes/generate")
async def generate_themes(project_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.get("/{project_id}/findings")
async def list_project_findings(project_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("/{project_id}/findings/generate")
async def generate_findings(project_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.get("/{project_id}/recommendations")
async def list_project_recommendations(project_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("/{project_id}/recommendations/generate")
async def generate_recommendations(project_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("/{project_id}/export")
async def export_project(project_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.get("/{project_id}/jobs")
async def list_project_jobs(project_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")
