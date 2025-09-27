from pydantic import BaseModel
from typing import List

class TopicSuggestionRequest(BaseModel):
    keyword: str

class TopicSuggestionResponse(BaseModel):
    suggested_topics: List[str]