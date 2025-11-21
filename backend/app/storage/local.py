import os
import shutil
from typing import BinaryIO
from app.storage.base import StorageProvider
from app.config.settings import settings

class LocalStorage(StorageProvider):
    def __init__(self):
        self.upload_dir = "uploads"
        os.makedirs(self.upload_dir, exist_ok=True)

    async def upload(self, file: BinaryIO, filename: str, content_type: str) -> str:
        file_path = os.path.join(self.upload_dir, filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file, buffer)
        return file_path

    async def download(self, file_path: str) -> bytes:
        with open(file_path, "rb") as f:
            return f.read()

    async def generate_presigned_url(self, file_path: str, expiration: int = 3600) -> str:
        # In local dev, just return the path or a localhost URL
        return f"http://localhost:8000/files/download/{os.path.basename(file_path)}"

    async def delete(self, file_path: str) -> bool:
        if os.path.exists(file_path):
            os.remove(file_path)
            return True
        return False
