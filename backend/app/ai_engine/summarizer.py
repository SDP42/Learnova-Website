from transformers import pipeline
from app.config.settings import settings

class SummarizerPipeline:
    def __init__(self):
        # Lazy loading to save resources if not used
        self.summarizer = None

    def _load_model(self):
        if not self.summarizer:
            # Using t5-small for efficiency, can be swapped for BART
            self.summarizer = pipeline("summarization", model="t5-small")

    def summarize(self, text: str, max_length: int = 130, min_length: int = 30) -> str:
        self._load_model()
        try:
            # Truncate text if too long for the model
            if len(text) > 1024:
                text = text[:1024]
                
            summary = self.summarizer(text, max_length=max_length, min_length=min_length, do_sample=False)
            return summary[0]['summary_text']
        except Exception as e:
            print(f"Summarization Error: {e}")
            return "Error generating summary."

summarizer_pipeline = SummarizerPipeline()
