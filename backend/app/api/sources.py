from fastapi import APIRouter, HTTPException

router = APIRouter()


@router.post("/upload")
async def upload_source():
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("/upload/batch")
async def upload_sources_batch():
    raise HTTPException(status_code=501, detail="Not implemented")


@router.get("/{source_id}")
async def get_source(source_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.delete("/{source_id}")
async def delete_source(source_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("/{source_id}/reprocess")
async def reprocess_source(source_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")
