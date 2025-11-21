from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.sql_models import FileMetadata
from app.repositories.base import BaseRepository

class FileRepository(BaseRepository[FileMetadata]):
    def __init__(self, db: AsyncSession):
        super().__init__(FileMetadata, db)

    async def get_by_user(self, user_id: str, skip: int = 0, limit: int = 100):
        result = await self.db.execute(
            select(FileMetadata).filter(FileMetadata.owner_id == user_id).offset(skip).limit(limit)
        )
        return result.scalars().all()
