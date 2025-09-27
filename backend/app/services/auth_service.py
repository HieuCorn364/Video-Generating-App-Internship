from app.models.models import Users
from app.extensions import db
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import create_access_token, create_refresh_token


def signup_user(data):
    if Users.query.filter_by(email=data['email']).first():
        return {"message": "Email already exists"}, 400
    if Users.query.filter_by(username=data['username']).first():
        return {"message": "Username already exists"}, 400

    user = Users(
        username=data['username'],
        email=data['email'],
        password_hash=generate_password_hash(data['password'])
    )
    db.session.add(user)
    db.session.commit()

    return {"message": "User registered"}, 201


def login_user(data):
    user = Users.query.filter_by(username=data['username']).first()
    if not user or not check_password_hash(user.password_hash, data['password']):
        return {"message": "Invalid credentials"}, 401

    access_token = create_access_token(identity=str(user.id))
    refresh_token = create_refresh_token(identity=str(user.id))

    return {
        "access_token": access_token,
        "refresh_token": refresh_token
    }, 200
