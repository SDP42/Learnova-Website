import boto3
from botocore.exceptions import ClientError
from typing import BinaryIO
from app.storage.base import StorageProvider
from app.config.settings import settings

class S3Storage(StorageProvider):
    def __init__(self):
        self.client = boto3.client(
            "s3",
            aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
            aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY,
            region_name=settings.AWS_REGION,
        )
        self.bucket = settings.AWS_BUCKET_NAME

    async def upload(self, file: BinaryIO, filename: str, content_type: str) -> str:
        try:
            self.client.upload_fileobj(
                file,
                self.bucket,
                filename,
                ExtraArgs={"ContentType": content_type}
            )
            return filename
        except ClientError as e:
            print(f"S3 Upload Error: {e}")
            raise e

    async def download(self, file_path: str) -> bytes:
        # Note: For large files, streaming is better, but keeping it simple for now
        response = self.client.get_object(Bucket=self.bucket, Key=file_path)
        return response["Body"].read()

    async def generate_presigned_url(self, file_path: str, expiration: int = 3600) -> str:
        try:
            response = self.client.generate_presigned_url(
                "get_object",
                Params={"Bucket": self.bucket, "Key": file_path},
                ExpiresIn=expiration,
            )
            return response
        except ClientError as e:
            print(f"S3 Presign Error: {e}")
            return ""

    async def delete(self, file_path: str) -> bool:
        try:
            self.client.delete_object(Bucket=self.bucket, Key=file_path)
            return True
        except ClientError:
            return False
