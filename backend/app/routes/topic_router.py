from flask import Blueprint, request, jsonify
from app.services.gemini_service import get_suggested_topics
from app.models.topic_model import TopicSuggestionRequest, TopicSuggestionResponse
from flask_jwt_extended import jwt_required, current_user


topic_bp = Blueprint("topic", __name__)


@topic_bp.route("/suggestions", methods=["POST"])
@jwt_required()
def suggest_topic():
    try:
        data = request.get_json()
        req = TopicSuggestionRequest(**data)  # Validate input using Pydantic
        topics = get_suggested_topics(req.keyword)
        res = TopicSuggestionResponse(suggested_topics=topics)
        return jsonify(res.dict())
    except Exception as e:
        return jsonify({"suggested_topics": [f"Lỗi: {str(e)}"]}), 500
