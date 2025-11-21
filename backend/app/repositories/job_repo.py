from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.sql_models import Job
from app.repositories.base import BaseRepository

class JobRepository(BaseRepository[Job]):
    def __init__(self, db: AsyncSession):
        super().__init__(Job, db)

    async def get_by_task_id(self, task_id: str) -> Job | None:
        result = await self.db.execute(select(Job).filter(Job.task_id == task_id))
        return result.scalars().first()
    
    async def get_by_user(self, user_id: str, skip: int = 0, limit: int = 100):
        result = await self.db.execute(
            select(Job).filter(Job.owner_id == user_id).offset(skip).limit(limit)
        )
        return result.scalars().all()
