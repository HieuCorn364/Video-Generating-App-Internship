from pydantic import BaseModel


class ScriptRequest(BaseModel):
    topic: str
    tone: str = "thân thiện"
    length: str = "ngắn"


class ScriptResponse(BaseModel):
    script: str
