from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app.services.script_service import generate_video_script
from app.models.script_model import ScriptRequest, ScriptResponse

script_bp = Blueprint("script", __name__, url_prefix="/api/script")


@script_bp.route("/generate", methods=["POST"])
@jwt_required()
def generate_script():
    try:
        data = request.get_json()
        req = ScriptRequest(**data)  # Validate with Pydantic
        script = generate_video_script(req.topic, req.tone, req.length)
        res = ScriptResponse(script=script)
        return jsonify(res.dict())
    except Exception as e:
        return jsonify({"script": f"Lỗi: {str(e)}"}), 500
