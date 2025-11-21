from pydantic import BaseModel, Field
from typing import Optional, List, Any, Dict
from datetime import datetime
import uuid

def generate_uuid():
    return str(uuid.uuid4())

class MongoBaseModel(BaseModel):
    id: str = Field(default_factory=generate_uuid, alias="_id")
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True

class OCRDocument(MongoBaseModel):
    job_id: str
    file_id: str
    raw_text: str
    confidence: float
    pages: List[Dict[str, Any]] = [] # Detailed page-level info

class ParsedDocument(MongoBaseModel):
    job_id: str
    file_id: str
    parsed_content: Dict[str, Any] # Structured JSON from PPT/PDF
    metadata: Dict[str, Any] = {}

class AIArtifact(MongoBaseModel):
    job_id: str
    artifact_type: str # image, summary, etc.
    content: Any # Could be text summary or path to generated image
    metadata: Dict[str, Any] = {}
