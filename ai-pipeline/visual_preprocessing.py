import cv2
import pytesseract
from fastapi import FastAPI

app = FastAPI(title="PALMS AI Pipeline - Visual Preprocessing")

@app.get("/")
def read_root():
    return {"message": "AI Pipeline Preprocessing Service"}

def detect_changes(frame1, frame2):
    """
    Stub for detecting changes between two frames.
    """
    # TODO: Implement structural similarity index or frame differencing
    return {"diff_score": 0.05, "significant_change": False}

def extract_text(frame):
    """
    Stub for OCR extraction from a video frame.
    """
    # gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    # text = pytesseract.image_to_string(gray)
    text = "Stubbed OCR text output"
    return {"extracted_text": text}

@app.post("/process-frame")
def process_frame():
    # Placeholder endpoint to process video frames sent from the backend or frontend
    return {"status": "Frame processed", "text": "...", "change_detected": False}
