from app.repositories.job_repo import JobRepository
from app.models.sql_models import Job
from typing import List

class JobService:
    def __init__(self, job_repo: JobRepository):
        self.job_repo = job_repo

    async def create_job(self, task_id: str, job_type: str, owner_id: str, file_id: str = None) -> Job:
        job_data = {
            "task_id": task_id,
            "job_type": job_type,
            "owner_id": owner_id,
            "file_id": file_id,
            "status": "PENDING"
        }
        return await self.job_repo.create(job_data)

    async def get_job(self, job_id: str) -> Job:
        return await self.job_repo.get(job_id)

    async def get_user_jobs(self, user_id: str) -> List[Job]:
        return await self.job_repo.get_by_user(user_id)

    async def update_status(self, task_id: str, status: str, result_id: str = None):
        job = await self.job_repo.get_by_task_id(task_id)
        if job:
            update_data = {"status": status}
            if result_id:
                update_data["result_id"] = result_id
            await self.job_repo.update(job.id, update_data)
