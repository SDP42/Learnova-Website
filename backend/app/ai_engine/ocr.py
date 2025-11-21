import pytesseract
import cv2
import numpy as np
from PIL import Image
import io

class OCRPipeline:
    def __init__(self):
        # Ensure tesseract is installed on the system
        pass

    def preprocess_image(self, image_bytes: bytes) -> np.ndarray:
        nparr = np.frombuffer(image_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        # Convert to grayscale
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        # Apply thresholding to preprocess the image
        gray = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY | cv2.THRESH_OTSU)[1]
        
        return gray

    def extract_text(self, image_bytes: bytes) -> str:
        try:
            # Open image with PIL for Tesseract
            image = Image.open(io.BytesIO(image_bytes))
            
            # Extract text
            text = pytesseract.image_to_string(image)
            return text.strip()
        except Exception as e:
            print(f"OCR Error: {e}")
            return ""

ocr_pipeline = OCRPipeline()
