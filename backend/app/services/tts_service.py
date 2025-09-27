from gtts import gTTS
import os
import uuid


def generate_audio_from_script(script_text: str) -> str:
    os.makedirs("static/temp/audio", exist_ok=True)

    filename = f"{uuid.uuid4().hex}.mp3"
    file_path = os.path.join("static/temp/audio", filename)

    tts = gTTS(script_text, lang='vi')
    tts.save(file_path)

    return file_path  # Or you can upload this file to Cloudinary and return the URL
