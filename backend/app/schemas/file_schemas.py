from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class FileResponse(BaseModel):
    id: str
    filename: str
    content_type: str
    size: int
    created_at: datetime
    
    class Config:
        from_attributes = True
