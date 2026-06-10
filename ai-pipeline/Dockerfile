FROM python:3.11-slim

WORKDIR /app

# Install system dependencies for OpenCV and Tesseract
RUN apt-get update && \
    apt-get install -y tesseract-ocr libgl1-mesa-glx libglib2.0-0 && \
    rm -rf /var/lib/apt/lists/*

COPY requirements.txt .

RUN pip install --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

COPY . .

# Assuming we might run a lightweight FastAPI server to wrap the ML pipeline
CMD ["uvicorn", "visual_preprocessing:app", "--host", "0.0.0.0", "--port", "8001"]
