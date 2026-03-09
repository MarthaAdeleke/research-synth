from fastapi import APIRouter, HTTPException

router = APIRouter()


@router.get("/{theme_id}")
async def get_theme(theme_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.put("/{theme_id}")
async def update_theme(theme_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.delete("/{theme_id}")
async def delete_theme(theme_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("/merge")
async def merge_themes():
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("/{theme_id}/split")
async def split_theme(theme_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")
