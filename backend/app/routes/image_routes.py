# routes/image.py
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
import os
import uuid

image_bp = Blueprint("image", __name__, url_prefix="/api/image")


@image_bp.route("/upload", methods=["POST"])
@jwt_required()
def upload_image():
    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    image = request.files['image']
    filename = f"{uuid.uuid4().hex}.jpg"
    save_path = os.path.join("static/temp/images", filename)
    os.makedirs("static/temp/images", exist_ok=True)
    image.save(save_path)

    return jsonify({"image_path": save_path})
