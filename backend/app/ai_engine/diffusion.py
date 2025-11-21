from diffusers import StableDiffusionPipeline
import torch
import io

class DiffusionPipeline:
    def __init__(self):
        self.pipe = None

    def _load_model(self):
        if not self.pipe:
            # Use CPU friendly settings if no CUDA
            device = "cuda" if torch.cuda.is_available() else "cpu"
            # Using a smaller model or standard SD 1.5
            self.pipe = StableDiffusionPipeline.from_pretrained("runwayml/stable-diffusion-v1-5")
            self.pipe = self.pipe.to(device)
            if device == "cpu":
                # Enable attention slicing for lower memory usage on CPU
                self.pipe.enable_attention_slicing()

    def generate(self, prompt: str) -> bytes:
        self._load_model()
        try:
            image = self.pipe(prompt).images[0]
            img_byte_arr = io.BytesIO()
            image.save(img_byte_arr, format='PNG')
            return img_byte_arr.getvalue()
        except Exception as e:
            print(f"Diffusion Error: {e}")
            return b""

diffusion_pipeline = DiffusionPipeline()
