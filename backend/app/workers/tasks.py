import asyncio
from app.workers.celery_app import celery_app
from app.ai_engine.ocr import ocr_pipeline
from app.ai_engine.summarizer import summarizer_pipeline
from app.ai_engine.vision import vision_pipeline
from app.ai_engine.diffusion import diffusion_pipeline
from app.ai_engine.parser import document_parser
from app.storage.service import storage_service
from app.config.database import get_mongo_db
from app.repositories.mongo_repo import MongoRepository
import base64

# Helper to run async code in sync Celery task
def run_async(coro):
    loop = asyncio.get_event_loop()
    if loop.is_running():
        return asyncio.ensure_future(coro)
    return loop.run_until_complete(coro)

@celery_app.task(bind=True)
def process_ocr_task(self, file_path: str, job_id: str):
    # Download file
    file_bytes = run_async(storage_service.download(file_path))
    
    # Run OCR
    # Preprocess
    processed_img = ocr_pipeline.preprocess_image(file_bytes)
    # Extract (need to convert back to bytes for Tesseract wrapper if needed, or adjust wrapper)
    # For simplicity, passing original bytes to wrapper which handles PIL opening
    text = ocr_pipeline.extract_text(file_bytes)
    
    # Save result to Mongo
    async def save_result():
        db = await get_mongo_db()
        repo = MongoRepository(db, "ocr_results")
        await repo.create({
            "job_id": job_id,
            "raw_text": text,
            "status": "COMPLETED"
        })
    
    run_async(save_result())
    return {"status": "COMPLETED", "job_id": job_id}

@celery_app.task(bind=True)
def process_summary_task(self, text: str, job_id: str):
    summary = summarizer_pipeline.summarize(text)
    
    async def save_result():
        db = await get_mongo_db()
        repo = MongoRepository(db, "summaries")
        await repo.create({
            "job_id": job_id,
            "summary": summary,
            "original_length": len(text),
            "status": "COMPLETED"
        })
        
    run_async(save_result())
    return {"status": "COMPLETED", "job_id": job_id}

@celery_app.task(bind=True)
def process_image_generation_task(self, prompt: str, job_id: str):
    image_bytes = diffusion_pipeline.generate(prompt)
    
    # Upload generated image
    filename = f"generated/{job_id}.png"
    async def upload_and_save():
        path = await storage_service.upload(io.BytesIO(image_bytes), filename, "image/png")
        
        db = await get_mongo_db()
        repo = MongoRepository(db, "generated_images")
        await repo.create({
            "job_id": job_id,
            "prompt": prompt,
            "image_path": path,
            "status": "COMPLETED"
        })
        return path

    path = run_async(upload_and_save())
    return {"status": "COMPLETED", "job_id": job_id, "path": path}

@celery_app.task(bind=True)
def process_document_parsing_task(self, file_path: str, job_id: str, file_type: str):
    file_bytes = run_async(storage_service.download(file_path))
    
    if file_type == "pptx":
        result = document_parser.parse_pptx(file_bytes)
    else:
        result = document_parser.parse_pdf(file_bytes)
        
    async def save_result():
        db = await get_mongo_db()
        repo = MongoRepository(db, "parsed_documents")
        await repo.create({
            "job_id": job_id,
            "parsed_content": result,
            "file_type": file_type,
            "status": "COMPLETED"
        })
        
    run_async(save_result())
    return {"status": "COMPLETED", "job_id": job_id}
