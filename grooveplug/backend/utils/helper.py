import boto3, uuid
from fastapi import UploadFile
from decouple import config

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

def upload_to_s3(file: UploadFile):
    file_key = f"events/{uuid.uuid4()}_{file.filename}"
    s3.upload_fileobj(file.file, AWS_S3_BUCKET, file_key, ExtraArgs={"ACL": "public-read"})
    return f"https://{AWS_S3_BUCKET}.s3.{AWS_REGION}.amazonaws.com/{file_key}"
