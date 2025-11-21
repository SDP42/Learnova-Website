from transformers import pipeline
from PIL import Image
import io

class VisionPipeline:
    def __init__(self):
        self.classifier = None

    def _load_model(self):
        if not self.classifier:
            self.classifier = pipeline("image-classification", model="google/vit-base-patch16-224")

    def classify(self, image_bytes: bytes):
        self._load_model()
        try:
            image = Image.open(io.BytesIO(image_bytes))
            results = self.classifier(image)
            return results # Returns list of dicts with label and score
        except Exception as e:
            print(f"Vision Error: {e}")
            return []

vision_pipeline = VisionPipeline()
