from abc import ABC, abstractmethod
from typing import BinaryIO

class StorageProvider(ABC):
    @abstractmethod
    async def upload(self, file: BinaryIO, filename: str, content_type: str) -> str:
        """Upload a file and return its path/key"""
        pass

    @abstractmethod
    async def download(self, file_path: str) -> bytes:
        """Download a file and return its bytes"""
        pass

    @abstractmethod
    async def generate_presigned_url(self, file_path: str, expiration: int = 3600) -> str:
        """Generate a temporary public URL"""
        pass

    @abstractmethod
    async def delete(self, file_path: str) -> bool:
        """Delete a file"""
        pass
