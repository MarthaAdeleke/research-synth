from fastapi import APIRouter, HTTPException

router = APIRouter()


@router.get("/{recommendation_id}")
async def get_recommendation(recommendation_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.put("/{recommendation_id}")
async def update_recommendation(recommendation_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.delete("/{recommendation_id}")
async def delete_recommendation(recommendation_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("/{recommendation_id}/prioritize")
async def prioritize_recommendation(recommendation_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")
