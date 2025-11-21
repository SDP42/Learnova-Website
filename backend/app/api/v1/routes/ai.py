from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.config.database import get_db
from app.repositories.job_repo import JobRepository
from app.repositories.file_repo import FileRepository
from app.services.job_service import JobService
from app.services.file_service import FileService
from app.services.ai_service import AIService
from app.schemas.ai_schemas import OCRRequest, SummaryRequest, ImageGenRequest, ParseRequest
from app.schemas.job_schemas import JobResponse
from app.api.deps import get_current_user
from app.models.sql_models import User

router = APIRouter()

async def get_ai_service(db: AsyncSession = Depends(get_db)) -> AIService:
    job_repo = JobRepository(db)
    file_repo = FileRepository(db)
    job_service = JobService(job_repo)
    file_service = FileService(file_repo)
    return AIService(job_service, file_service)

@router.post("/ocr", response_model=JobResponse)
async def run_ocr(
    request: OCRRequest,
    service: AIService = Depends(get_ai_service),
    current_user: User = Depends(get_current_user)
):
    return await service.start_ocr(request.file_id, current_user.id)

@router.post("/summarize", response_model=JobResponse)
async def summarize_text(
    request: SummaryRequest,
    service: AIService = Depends(get_ai_service),
    current_user: User = Depends(get_current_user)
):
    return await service.start_summary(request.text, current_user.id)

@router.post("/generate-image", response_model=JobResponse)
async def generate_image(
    request: ImageGenRequest,
    service: AIService = Depends(get_ai_service),
    current_user: User = Depends(get_current_user)
):
    return await service.start_image_generation(request.prompt, current_user.id)

@router.post("/parse-doc", response_model=JobResponse)
async def parse_document(
    request: ParseRequest,
    service: AIService = Depends(get_ai_service),
    current_user: User = Depends(get_current_user)
):
    return await service.start_parsing(request.file_id, request.file_type, current_user.id)
