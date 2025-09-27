# backend/app/services/gemini_service.py

import os
import requests
import re

API_KEY = os.getenv("GEMINI_API_KEY")
API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={API_KEY}"


def get_suggested_topics(keyword: str) -> list[str]:
    prompt = (
        f"Liệt kê đúng 10 xu hướng thịnh hành tại Việt Nam liên quan đến từ khóa \"{keyword}\". "
        f"Mỗi xu hướng viết trên một dòng, đánh số thứ tự và định dạng như sau:\n"
        f"1. **Xu hướng 1**\n2. **Xu hướng 2**\n...\n10. **Xu hướng 10**\n"
        f"Trả kết quả bằng tiếng Việt."
    )

    payload = {
        "contents": [
            {
                "role": "user",
                "parts": [{"text": prompt}]
            }
        ]
    }

    response = requests.post(API_URL, json=payload)
    response.raise_for_status()
    result = response.json()
    text = result["candidates"][0]["content"]["parts"][0]["text"]

    print("Gemini raw response:\n", text)  # Debugging line

    topics = re.findall(r"\d+\.\s?\*\*(.*?)\*\*", text)
    if not topics:
        topics = re.findall(r"\d+\.\s+(.+?)(?=\n\d+\.|\Z)", text, re.DOTALL)
    if not topics:
        topics = text.split(";")

    topics = [t.strip(" *•-\n") for t in topics if len(t.strip()) > 5]
    return topics[:10]
