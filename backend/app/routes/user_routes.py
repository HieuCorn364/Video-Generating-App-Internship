from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, current_user

user_bp = Blueprint('user', __name__)


@user_bp.route('/me', methods=['GET'])
@jwt_required()
def get_my_profile():
    return jsonify({
        "id": current_user.id,
        "username": current_user.username,
        "email": current_user.email
    })
