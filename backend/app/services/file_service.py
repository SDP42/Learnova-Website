from typing import BinaryIO
from app.repositories.file_repo import FileRepository
from app.storage.service import storage_service
from app.models.sql_models import FileMetadata

class FileService:
    def __init__(self, file_repo: FileRepository):
        self.file_repo = file_repo

    async def upload_file(self, file: BinaryIO, filename: str, content_type: str, size: int, user_id: str) -> FileMetadata:
        # Upload to storage
        storage_path = await storage_service.upload(file, filename, content_type)
        
        # Save metadata
        file_data = {
            "filename": filename,
            "content_type": content_type,
            "size": size,
            "storage_path": storage_path,
            "storage_provider": "local", # or dynamic
            "owner_id": user_id
        }
        return await self.file_repo.create(file_data)

    async def get_file(self, file_id: str) -> FileMetadata:
        return await self.file_repo.get(file_id)

    async def get_download_url(self, file_id: str) -> str:
        file_meta = await self.file_repo.get(file_id)
        if not file_meta:
            return None
        return await storage_service.generate_presigned_url(file_meta.storage_path)
