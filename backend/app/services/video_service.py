from moviepy.editor import (
    ImageClip, AudioFileClip, CompositeVideoClip, TextClip
)
import math
import os
from PIL import Image


# Patch ANTIALIAS for backward compatibility
if not hasattr(Image, 'ANTIALIAS'):
    Image.ANTIALIAS = Image.Resampling.LANCZOS


def round_even(n):
    return int(math.ceil(n / 2.) * 2)


def split_script_to_lines(script: str, words_per_line=7):
    words = script.split()
    return [' '.join(words[i:i + words_per_line]) for i in range(0, len(words), words_per_line)]


def create_subtitle_clips(lines, total_duration, video_size, font_size=40, color='white'):
    subtitle_clips = []

    # Compute total word count for proportionate timing
    word_counts = [len(line.split()) for line in lines]
    total_words = sum(word_counts)

    current_start = 0

    for line, count in zip(lines, word_counts):
        # Calculate line duration based on word proportion
        line_duration = total_duration * (count / total_words)

        txt_clip = TextClip(
            line, fontsize=font_size, color=color, font="Arial",
            size=(video_size[0] * 3 // 4, None), method='caption'
        ).set_position(("center", video_size[1] - 100)) \
         .set_duration(line_duration).set_start(current_start)

        subtitle_clips.append(txt_clip)
        current_start += line_duration

    return subtitle_clips


def create_video_from_existing_audio(audio_path: str, image_path: str, script: str, output_path="final_video.mp4"):
    if not os.path.exists(audio_path):
        raise FileNotFoundError(f"Audio file not found at {audio_path}")
    if not os.path.exists(image_path):
        raise FileNotFoundError(f"Image file not found at {image_path}")

    # Load audio and image
    audio = AudioFileClip(audio_path)
    image = ImageClip(image_path).set_duration(audio.duration).set_audio(audio)

    # Ensure even dimensions
    w, h = image.size
    w_even, h_even = round_even(w), round_even(h)
    image = image.resize((w_even, h_even))

    # Create subtitles
    lines = split_script_to_lines(script)
    subtitles = create_subtitle_clips(lines, audio.duration, (w_even, h_even))

    # Combine image and subtitles
    final_video = CompositeVideoClip([image] + subtitles)

    # Export video
    final_video.write_videofile(
        output_path,
        fps=24,
        codec="libx264",
        audio_codec="aac",
        temp_audiofile="temp-audio.m4a",
        remove_temp=True,
        ffmpeg_params=["-pix_fmt", "yuv420p"]
    )

    return output_path
