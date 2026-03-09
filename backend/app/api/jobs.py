from fastapi import APIRouter, HTTPException

router = APIRouter()


@router.get("/{job_id}")
async def get_job(job_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")
