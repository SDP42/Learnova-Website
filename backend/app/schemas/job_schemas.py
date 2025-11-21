from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class JobCreate(BaseModel):
    job_type: str
    file_id: Optional[str] = None
    # Additional params can be passed via query or body depending on job type

class JobResponse(BaseModel):
    id: str
    task_id: str
    job_type: str
    status: str
    result_id: Optional[str] = None
    error_message: Optional[str] = None
    created_at: datetime
    
    class Config:
        from_attributes = True
