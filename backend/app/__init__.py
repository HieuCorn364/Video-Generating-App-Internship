from flask import Flask
from .config import Config
from .extensions import db, jwt
from .routes.auth_routes import auth_bp
from .routes.user_routes import user_bp
from .models.models import Users
from .routes.video_routes import video_bp
from .routes.topic_router import topic_bp
from .routes.script_routes import script_bp
from .routes.audio_routes import audio_bp
from .routes.video_routes import video_bp
from .routes.image_routes import image_bp
import os
from flask_cors import CORS


def create_app():
    app = Flask(__name__, static_folder=os.path.join(os.getcwd(), "static"))
    app.config.from_object(Config)
    CORS(app)
    print("Static folder path:", app.static_folder)

    db.init_app(app)
    jwt.init_app(app)

    @jwt.user_lookup_loader
    def user_lookup_callback(_jwt_header, jwt_data):
        identity = jwt_data["sub"]
        return db.session.get(Users, identity)

    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(user_bp, url_prefix='/api/user')
    # app.register_blueprint(video_bp, url_prefix='/api/videos')
    app.register_blueprint(topic_bp, url_prefix='/api/topic')
    app.register_blueprint(script_bp, url_prefix='/api/script')
    app.register_blueprint(audio_bp, url_prefix="/api/audio")
    app.register_blueprint(video_bp, url_prefix='/api/video')
    app.register_blueprint(image_bp, url_prefix='/api/image')

    with app.app_context():
        db.create_all()

    return app
