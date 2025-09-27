import os
import requests

API_KEY = os.getenv("GEMINI_API_KEY")
API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={API_KEY}"


def generate_video_script(topic: str, tone: str = "thân thiện", length: str = "ngắn") -> str:
    prompt = (
        f"Viết một đoạn nội dung thuyết minh mạch lạc, giọng văn {tone}, độ dài {length} "
        f"về chủ đề \"{topic}\". "
        "Chỉ trả lại nội dung sẽ được đọc bởi giọng đọc, không tiêu đề, không định dạng, không ghi chú, không dàn cảnh. "
        "Không được xuống dòng, không dùng dấu gạch đầu dòng hoặc ký tự đặc biệt. "
        "Toàn bộ nội dung phải nằm trên một dòng, chỉ sử dụng dấu câu tiếng Việt như dấu chấm và dấu phẩy để chia câu."
    )

    payload = {
        "contents": [{"role": "user", "parts": [{"text": prompt}]}]
    }

    response = requests.post(API_URL, json=payload)
    response.raise_for_status()
    result = response.json()
    raw_script = result["candidates"][0]["content"]["parts"][0]["text"]
    return raw_script.strip()
