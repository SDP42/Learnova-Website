from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.config.database import get_db
from app.repositories.file_repo import FileRepository
from app.services.file_service import FileService
from app.schemas.file_schemas import FileResponse
from app.api.deps import get_current_user
from app.models.sql_models import User

router = APIRouter()

async def get_file_service(db: AsyncSession = Depends(get_db)) -> FileService:
    repo = FileRepository(db)
    return FileService(repo)

@router.post("/upload", response_model=FileResponse)
async def upload_file(
    file: UploadFile = File(...),
    service: FileService = Depends(get_file_service),
    current_user: User = Depends(get_current_user)
):
    return await service.upload_file(
        file.file,
        file.filename,
        file.content_type,
        file.size, # Note: UploadFile doesn't always have size populated correctly without reading, but for now assuming it's fine or we handle it
        current_user.id
    )

@router.get("/{file_id}/download")
async def download_file(
    file_id: str,
    service: FileService = Depends(get_file_service),
    current_user: User = Depends(get_current_user)
):
    url = await service.get_download_url(file_id)
    if not url:
        raise HTTPException(status_code=404, detail="File not found")
    return {"url": url}
