from pydantic import BaseModel
from typing import Optional, List

class OCRRequest(BaseModel):
    file_id: str

class SummaryRequest(BaseModel):
    text: str
    max_length: Optional[int] = 130

class ImageGenRequest(BaseModel):
    prompt: str

class ParseRequest(BaseModel):
    file_id: str
    file_type: str # pptx or pdf
