import boto3, uuid
from fastapi import UploadFile
from decouple import config
import aiohttp

AWS_ACCESS_KEY_ID = config("AWS_ACCESS_KEY_ID")
AWS_SECRET_ACCESS_KEY = config("AWS_SECRET_ACCESS_KEY")
AWS_S3_BUCKET = config("AWS_S3_BUCKET")
AWS_REGION = config("AWS_REGION", default="us-east-1")

s3 = boto3.client(
    "s3",
    region_name=AWS_REGION,
    aws_access_key_id=AWS_ACCESS_KEY_ID,
    aws_secret_access_key=AWS_SECRET_ACCESS_KEY,
)

async def upload_image_to_s3(file, filename):
    s3 = boto3.client('s3')
    loop = asyncio.get_event_loop()
    await loop.run_in_executor(None, s3.upload_fileobj, file.file, "your-bucket", filename)
    return f"https://your-bucket.s3.amazonaws.com/{filename}"
