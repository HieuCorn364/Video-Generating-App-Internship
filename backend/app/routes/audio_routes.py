# routes/audio.py
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app.services.tts_service import generate_audio_from_script  # sẽ viết ở bước 2

audio_bp = Blueprint("audio", __name__)


@audio_bp.route("/generate", methods=["POST"])
@jwt_required()
def generate_audio():
    try:
        data = request.get_json()
        script = data.get("script", "")
        if not script:
            return jsonify({"error": "Missing script"}), 400

        audio_url = generate_audio_from_script(script)
        return jsonify({"audio_url": audio_url})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
