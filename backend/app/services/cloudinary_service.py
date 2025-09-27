import cloudinary
import cloudinary.uploader
import cloudinary.api

# Cấu hình
cloudinary.config(
    cloud_name='dswf3d9zm',
    api_key='846245555258671',
    api_secret='41TUGoqLuUSpghpgjBaxIokctfw',
    secure=True  # Sử dụng HTTPS
)


def upload_video_to_cloudinary(file_path: str, folder="videos"):
    response = cloudinary.uploader.upload_large(
        file_path,
        resource_type="video",
        folder=folder,
        use_filename=True,
        unique_filename=True
    )
    return {
        "url": response.get("secure_url"),
        "public_id": response.get("public_id"),
        "duration": response.get("duration"),
        "format": response.get("format"),
        "size_bytes": response.get("bytes")
    }
