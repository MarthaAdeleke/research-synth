from fastapi import APIRouter, HTTPException

router = APIRouter()


@router.get("/{finding_id}")
async def get_finding(finding_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.put("/{finding_id}")
async def update_finding(finding_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.delete("/{finding_id}")
async def delete_finding(finding_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")


@router.post("/{finding_id}/evidence")
async def add_finding_evidence(finding_id: str):
    raise HTTPException(status_code=501, detail="Not implemented")
