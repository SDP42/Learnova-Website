from app.workers.tasks import (
    process_ocr_task,
    process_summary_task,
    process_image_generation_task,
    process_document_parsing_task
)
from app.services.job_service import JobService
from app.services.file_service import FileService

class AIService:
    def __init__(self, job_service: JobService, file_service: FileService):
        self.job_service = job_service
        self.file_service = file_service

    async def start_ocr(self, file_id: str, user_id: str):
        file_meta = await self.file_service.get_file(file_id)
        if not file_meta:
            raise ValueError("File not found")
            
        # Start Celery task
        # We generate a job ID first or let Celery generate task ID
        # Here we let Celery generate task ID and then create Job record
        # But we need job_id inside task to update status/mongo. 
        # So we create Job record first with a placeholder task_id or generate UUID for job_id
        
        import uuid
        job_id = str(uuid.uuid4())
        
        task = process_ocr_task.delay(file_meta.storage_path, job_id)
        
        # Create Job record
        await self.job_service.create_job(
            task_id=task.id,
            job_type="ocr",
            owner_id=user_id,
            file_id=file_id
        )
        
        # Update Job with the job_id we generated if needed, but our model uses UUID as PK
        # Actually, we passed job_id to task. We should probably use the DB ID.
        # Let's refactor slightly: Create DB Job first, then pass its ID to task.
        
        # REFACTOR STRATEGY:
        # 1. Create Job with dummy task_id
        # 2. Start Task with Job ID
        # 3. Update Job with real Task ID
        
        job = await self.job_service.create_job(
            task_id="pending", 
            job_type="ocr", 
            owner_id=user_id, 
            file_id=file_id
        )
        
        task = process_ocr_task.delay(file_meta.storage_path, job.id)
        
        await self.job_service.job_repo.update(job.id, {"task_id": task.id})
        return job

    async def start_summary(self, text: str, user_id: str):
        job = await self.job_service.create_job(
            task_id="pending",
            job_type="summary",
            owner_id=user_id
        )
        task = process_summary_task.delay(text, job.id)
        await self.job_service.job_repo.update(job.id, {"task_id": task.id})
        return job

    async def start_image_generation(self, prompt: str, user_id: str):
        job = await self.job_service.create_job(
            task_id="pending",
            job_type="generation",
            owner_id=user_id
        )
        task = process_image_generation_task.delay(prompt, job.id)
        await self.job_service.job_repo.update(job.id, {"task_id": task.id})
        return job

    async def start_parsing(self, file_id: str, file_type: str, user_id: str):
        file_meta = await self.file_service.get_file(file_id)
        if not file_meta:
            raise ValueError("File not found")

        job = await self.job_service.create_job(
            task_id="pending",
            job_type="parsing",
            owner_id=user_id,
            file_id=file_id
        )
        task = process_document_parsing_task.delay(file_meta.storage_path, job.id, file_type)
        await self.job_service.job_repo.update(job.id, {"task_id": task.id})
        return job
