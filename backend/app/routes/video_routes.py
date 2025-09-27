from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.services.video_service import create_video_from_existing_audio
from app.services.cloudinary_service import upload_video_to_cloudinary
from app.extensions import db
from app.models.models import Videos
import os
import uuid

video_bp = Blueprint("video", __name__, url_prefix="/api/video")


@video_bp.route("/generate", methods=["POST"])
@jwt_required()
def generate_video():
    try:
        data = request.get_json()

        script = data.get("script", "")
        audio_path = data.get("audio_path")
        image_path = data.get("image_path")

        if not script or not audio_path or not image_path:
            return jsonify({"error": "Missing script, audio_path, or image_path"}), 400

        os.makedirs("static/temp/videos", exist_ok=True)
        filename = f"{uuid.uuid4().hex}.mp4"
        output_path = os.path.join("static/temp/videos", filename)

        create_video_from_existing_audio(
            audio_path, image_path, script, output_path)

        return jsonify({"video_url": output_path})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@video_bp.route("/confirm-upload", methods=["POST"])
@jwt_required()
def confirm_upload():
    try:
        data = request.get_json()
        video_path = data.get("video_path")
        title = data.get("title", "")
        description = data.get("description", "")
        user_id = get_jwt_identity()

        if not os.path.exists(video_path):
            return jsonify({"error": "Video file not found"}), 404

        upload_result = upload_video_to_cloudinary(video_path)
        video_url = upload_result["url"]
        duration = int(upload_result["duration"])

        # Save to DB
        new_video = Videos(
            user_id=user_id,
            title=title,
            description=description,
            cloudinary_url=video_url,
            duration_seconds=duration
        )
        db.session.add(new_video)
        db.session.commit()

        return jsonify({"message": "Upload successful", "video_url": video_url})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@video_bp.route("/", methods=["GET"])
@jwt_required()
def get_my_videos():
    try:
        user_id = get_jwt_identity()
        videos = Videos.query.filter_by(user_id=user_id).order_by(
            Videos.created_at.desc()).all()

        result = []
        for video in videos:
            result.append({
                "id": video.id,
                "title": video.title,
                "description": video.description,
                "cloudinary_url": video.cloudinary_url,
                "duration_seconds": video.duration_seconds,
                "created_at": video.created_at.strftime("%Y-%m-%d %H:%M:%S")
            })

        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
