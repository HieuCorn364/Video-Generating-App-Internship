from typing import List, Optional

from sqlalchemy import Boolean, DateTime, ForeignKeyConstraint, Integer, PrimaryKeyConstraint, String, Text, UniqueConstraint, text
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship
import datetime

from app.extensions import db


class Base(DeclarativeBase):
    pass


class Backgrounds(db.Model):
    __tablename__ = 'backgrounds'
    __table_args__ = (
        PrimaryKeyConstraint('id', name='backgrounds_pkey'),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    image_url: Mapped[str] = mapped_column(Text)
    video_id: Mapped[Optional[int]] = mapped_column(Integer)
    selected_by_user: Mapped[Optional[bool]] = mapped_column(
        Boolean, server_default=text('true'))
    created_at: Mapped[Optional[datetime.datetime]] = mapped_column(
        DateTime, server_default=text('CURRENT_TIMESTAMP'))


class Edits(db.Model):
    __tablename__ = 'edits'
    __table_args__ = (
        PrimaryKeyConstraint('id', name='edits_pkey'),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    video_id: Mapped[Optional[int]] = mapped_column(Integer)
    text_effects: Mapped[Optional[str]] = mapped_column(Text)
    stickers: Mapped[Optional[str]] = mapped_column(Text)
    background_music: Mapped[Optional[str]] = mapped_column(Text)
    created_at: Mapped[Optional[datetime.datetime]] = mapped_column(
        DateTime, server_default=text('CURRENT_TIMESTAMP'))


class Scripts(db.Model):
    __tablename__ = 'scripts'
    __table_args__ = (
        PrimaryKeyConstraint('id', name='scripts_pkey'),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    script_text: Mapped[str] = mapped_column(Text)
    video_id: Mapped[Optional[int]] = mapped_column(Integer)
    topic_keyword: Mapped[Optional[str]] = mapped_column(String(100))
    created_by_ai: Mapped[Optional[bool]] = mapped_column(
        Boolean, server_default=text('true'))
    created_at: Mapped[Optional[datetime.datetime]] = mapped_column(
        DateTime, server_default=text('CURRENT_TIMESTAMP'))


class Subtitles(db.Model):
    __tablename__ = 'subtitles'
    __table_args__ = (
        PrimaryKeyConstraint('id', name='subtitles_pkey'),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    subtitle_text: Mapped[str] = mapped_column(Text)
    video_id: Mapped[Optional[int]] = mapped_column(Integer)
    language: Mapped[Optional[str]] = mapped_column(String(10))
    created_at: Mapped[Optional[datetime.datetime]] = mapped_column(
        DateTime, server_default=text('CURRENT_TIMESTAMP'))


class Users(db.Model):
    __tablename__ = 'users'
    __table_args__ = (
        PrimaryKeyConstraint('id', name='users_pkey'),
        UniqueConstraint('email', name='users_email_key'),
        UniqueConstraint('username', name='users_username_key')
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    username: Mapped[str] = mapped_column(String(50))
    email: Mapped[str] = mapped_column(String(100))
    password_hash: Mapped[str] = mapped_column(Text)
    created_at: Mapped[Optional[datetime.datetime]] = mapped_column(
        DateTime, server_default=text('CURRENT_TIMESTAMP'))

    videos: Mapped[List['Videos']] = relationship(
        'Videos', back_populates='user')


class VideoExports(db.Model):
    __tablename__ = 'video_exports'
    __table_args__ = (
        PrimaryKeyConstraint('id', name='video_exports_pkey'),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    file_path: Mapped[str] = mapped_column(Text)
    video_id: Mapped[Optional[int]] = mapped_column(Integer)
    resolution: Mapped[Optional[str]] = mapped_column(String(20))
    format: Mapped[Optional[str]] = mapped_column(
        String(10), server_default=text("'mp4'::character varying"))
    exported_at: Mapped[Optional[datetime.datetime]] = mapped_column(
        DateTime, server_default=text('CURRENT_TIMESTAMP'))


class Voices(db.Model):
    __tablename__ = 'voices'
    __table_args__ = (
        PrimaryKeyConstraint('id', name='voices_pkey'),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    audio_file_path: Mapped[str] = mapped_column(Text)
    video_id: Mapped[Optional[int]] = mapped_column(Integer)
    voice_style: Mapped[Optional[str]] = mapped_column(String(50))
    language: Mapped[Optional[str]] = mapped_column(String(10))
    tts_provider: Mapped[Optional[str]] = mapped_column(String(50))
    created_at: Mapped[Optional[datetime.datetime]] = mapped_column(
        DateTime, server_default=text('CURRENT_TIMESTAMP'))


class Videos(db.Model):
    __tablename__ = 'videos'
    __table_args__ = (
        ForeignKeyConstraint(['user_id'], ['users.id'],
                             ondelete='CASCADE', name='videos_user_id_fkey'),
        PrimaryKeyConstraint('id', name='videos_pkey')
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    title: Mapped[str] = mapped_column(String(255))
    cloudinary_url: Mapped[str] = mapped_column(Text)
    user_id: Mapped[Optional[int]] = mapped_column(Integer)
    description: Mapped[Optional[str]] = mapped_column(Text)
    video_type: Mapped[Optional[str]] = mapped_column(String(50))
    duration_seconds: Mapped[Optional[int]] = mapped_column(Integer)
    created_at: Mapped[Optional[datetime.datetime]] = mapped_column(
        DateTime, server_default=text('CURRENT_TIMESTAMP'))

    user: Mapped[Optional['Users']] = relationship(
        'Users', back_populates='videos')
