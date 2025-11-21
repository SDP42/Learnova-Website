from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from app.config.database import get_db
from app.repositories.job_repo import JobRepository
from app.services.job_service import JobService
from app.schemas.job_schemas import JobResponse
from app.api.deps import get_current_user
from app.models.sql_models import User

router = APIRouter()

async def get_job_service(db: AsyncSession = Depends(get_db)) -> JobService:
    repo = JobRepository(db)
    return JobService(repo)

@router.get("/", response_model=List[JobResponse])
async def get_jobs(
    service: JobService = Depends(get_job_service),
    current_user: User = Depends(get_current_user)
):
    return await service.get_user_jobs(current_user.id)

@router.get("/{job_id}", response_model=JobResponse)
async def get_job(
    job_id: str,
    service: JobService = Depends(get_job_service),
    current_user: User = Depends(get_current_user)
):
    job = await service.get_job(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    if job.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    return job
