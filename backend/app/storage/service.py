from typing import BinaryIO
from app.config.settings import settings
from app.storage.base import StorageProvider
from app.storage.local import LocalStorage
from app.storage.s3 import S3Storage
from app.storage.gcp import GCPStorage

class StorageService:
    def __init__(self):
        self.provider: StorageProvider = self._get_provider()

    def _get_provider(self) -> StorageProvider:
        if settings.STORAGE_PROVIDER == "s3":
            return S3Storage()
        elif settings.STORAGE_PROVIDER == "gcp":
            return GCPStorage()
        else:
            return LocalStorage()

    async def upload(self, file: BinaryIO, filename: str, content_type: str) -> str:
        return await self.provider.upload(file, filename, content_type)

    async def download(self, file_path: str) -> bytes:
        return await self.provider.download(file_path)

    async def generate_presigned_url(self, file_path: str, expiration: int = 3600) -> str:
        return await self.provider.generate_presigned_url(file_path, expiration)

    async def delete(self, file_path: str) -> bool:
        return await self.provider.delete(file_path)

storage_service = StorageService()
