from google.cloud import storage
from typing import BinaryIO
from datetime import timedelta
from app.storage.base import StorageProvider
from app.config.settings import settings

class GCPStorage(StorageProvider):
    def __init__(self):
        self.client = storage.Client.from_service_account_json(settings.GCP_CREDENTIALS_JSON)
        self.bucket = self.client.bucket(settings.GCP_BUCKET_NAME)

    async def upload(self, file: BinaryIO, filename: str, content_type: str) -> str:
        blob = self.bucket.blob(filename)
        blob.upload_from_file(file, content_type=content_type)
        return filename

    async def download(self, file_path: str) -> bytes:
        blob = self.bucket.blob(file_path)
        return blob.download_as_bytes()

    async def generate_presigned_url(self, file_path: str, expiration: int = 3600) -> str:
        blob = self.bucket.blob(file_path)
        return blob.generate_signed_url(expiration=timedelta(seconds=expiration))

    async def delete(self, file_path: str) -> bool:
        blob = self.bucket.blob(file_path)
        blob.delete()
        return True
