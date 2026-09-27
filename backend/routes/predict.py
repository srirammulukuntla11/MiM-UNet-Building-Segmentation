# Prediction API route

import json
import time
from datetime import datetime
import os
import sys
import uuid
from collections import defaultdict
from fastapi import HTTPException

import cv2
import numpy as np
import torch

from fastapi import APIRouter, UploadFile, File
from fastapi.responses import JSONResponse, FileResponse

sys.path.append(
    os.path.join(
        os.path.dirname(__file__),
        "..",
        "model"
    )
)

sys.path.append(
    os.path.join(
        os.path.dirname(__file__),
        "..",
        "utils"
    )
)

from mim_unet import MiMUNet
from preprocess import preprocess_image
from postprocess import postprocess_mask

router = APIRouter()

DEVICE = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)

WEIGHT_PATH = os.path.join(
    os.path.dirname(__file__),
    "..",
    "weights",
    "best_model.pth"
)

UPLOAD_FOLDER = os.path.join(
    os.path.dirname(__file__),
    "..",
    "uploads"
)

OUTPUT_FOLDER = os.path.join(
    os.path.dirname(__file__),
    "..",
    "outputs"
)

HISTORY_FILE = os.path.join(
    os.path.dirname(__file__),
    "..",
    "database",
    "history.json"
)

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(OUTPUT_FOLDER, exist_ok=True)

if not os.path.exists(HISTORY_FILE):
    with open(HISTORY_FILE, "w") as f:
        json.dump([], f)

model = MiMUNet()

checkpoint = torch.load(
    WEIGHT_PATH,
    map_location=DEVICE,
    weights_only=False
)

model.load_state_dict(checkpoint)
print("[INFO] Loaded model: backend/weights/best_model.pth")

model.to(DEVICE)

model.eval()


@router.post("/predict")
async def predict(file: UploadFile = File(...)):

    extension = os.path.splitext(file.filename)[1]

    upload_filename = str(uuid.uuid4()) + extension

    output_filename = str(uuid.uuid4()) + ".png"

    upload_path = os.path.join(
        UPLOAD_FOLDER,
        upload_filename
    )

    contents = await file.read()

    with open(upload_path, "wb") as f:
        f.write(contents)

    print("Saved File :", upload_path)

    start_time = time.time()

    image, original = preprocess_image(upload_path)

    # Save preview image
    preview_filename = str(uuid.uuid4()) + "_preview.png"

    preview_path = os.path.join(
        OUTPUT_FOLDER,
        preview_filename
    )

    cv2.imwrite(
        preview_path,
        original
    )

    image = image.to(DEVICE)

    with torch.no_grad():
        prediction = model(image)

    mask = postprocess_mask(
        prediction,
        original.shape
    )

    inference_time = max(0.01, time.time() - start_time)

    # Calculate real building coverage percentage from mask
    total_pixels = mask.size
    building_pixels = int(np.sum(mask > 0))
    coverage_pct = round((building_pixels / total_pixels) * 100, 1) if total_pixels > 0 else 0.0

    mask_filename = output_filename

    output_path = os.path.join(
        OUTPUT_FOLDER,
        mask_filename
    )

    cv2.imwrite(
        output_path,
        mask
    )

    # Save History

    with open(HISTORY_FILE, "r") as f:
        history = json.load(f)

    history.append(
        {
            "id": str(uuid.uuid4()),
            "date": datetime.now().strftime("%d-%m-%Y %H:%M"),
            "original": f"http://127.0.0.1:8000/outputs/{preview_filename}",
            "prediction": f"http://127.0.0.1:8000/outputs/{mask_filename}",
            "time": f"{inference_time:.2f} s",
            "coverage": f"{coverage_pct:.1f}%"
        }
    )

    with open(HISTORY_FILE, "w") as f:
        json.dump(history, f, indent=4)

    return JSONResponse(
        {
            "success": True,
            "preview_url": f"http://127.0.0.1:8000/outputs/{preview_filename}",
            "mask_url": f"http://127.0.0.1:8000/outputs/{mask_filename}",
            "time": f"{inference_time:.2f} s",
            "coverage": f"{coverage_pct:.1f}%"
        }
    )


@router.get("/history")
def get_history():

    with open(HISTORY_FILE, "r") as f:
        history = json.load(f)

    history.reverse()

    return history


@router.get("/analytics")
@router.get("/api/analytics")
def get_analytics():

    if not os.path.exists(HISTORY_FILE):
        history = []
    else:
        try:
            with open(HISTORY_FILE, "r") as f:
                history = json.load(f)
        except Exception:
            history = []

    total_predictions = len(history)

    times = []
    coverages = []
    date_counts = {}

    for item in history:
        # Parse time (handles "0.42 s", 0.42, etc.)
        raw_time = item.get("time", "")
        if isinstance(raw_time, (int, float)):
            times.append(float(raw_time))
        elif isinstance(raw_time, str):
            clean_time = raw_time.replace("s", "").replace("sec", "").strip()
            try:
                times.append(float(clean_time))
            except ValueError:
                pass

        # Parse coverage (handles "37.5%", 37.5, etc.)
        raw_cov = item.get("coverage", "")
        if isinstance(raw_cov, (int, float)):
            coverages.append(float(raw_cov))
        elif isinstance(raw_cov, str):
            clean_cov = raw_cov.replace("%", "").strip()
            try:
                coverages.append(float(clean_cov))
            except ValueError:
                pass

        # Parse date for predictions_per_day
        raw_date = item.get("date", "")
        if raw_date:
            date_part = raw_date.split(" ")[0].strip()
            parsed_dt = None
            for fmt in ("%d-%m-%Y", "%Y-%m-%d", "%m-%d-%Y", "%d/%m/%Y"):
                try:
                    parsed_dt = datetime.strptime(date_part, fmt)
                    break
                except ValueError:
                    pass

            if parsed_dt:
                sort_key = parsed_dt.strftime("%Y-%m-%d")
                display_day = parsed_dt.strftime("%d %b")
            else:
                sort_key = date_part
                display_day = date_part

            if sort_key not in date_counts:
                date_counts[sort_key] = {"day": display_day, "count": 0}
            date_counts[sort_key]["count"] += 1

    # Averages
    if times:
        avg_time_val = round(sum(times) / len(times), 2)
        avg_time_str = f"{avg_time_val:.2f} s"
    else:
        avg_time_val = 0.0
        avg_time_str = "0.00 s"

    if coverages:
        avg_coverage_val = round(sum(coverages) / len(coverages), 1)
        avg_coverage_str = f"{avg_coverage_val:.1f}%"
    else:
        avg_coverage_val = 0.0
        avg_coverage_str = "0.0%"

    building_percentage = avg_coverage_val
    background_percentage = round(100.0 - avg_coverage_val, 1) if coverages else 100.0

    # Sorted predictions per day
    predictions_per_day = []
    for sort_key in sorted(date_counts.keys()):
        predictions_per_day.append(
            {
                "day": date_counts[sort_key]["day"],
                "predictions": date_counts[sort_key]["count"],
                "date": sort_key,
            }
        )

    # Fixed WHU test benchmark metrics
    model_performance = {
        "dataset": "WHU Building Dataset",
        "test_images": 2416,
        "precision": 88.33,
        "recall": 93.54,
        "f1_score": 90.86,
        "dice": 90.86,
        "iou": 83.25,
        "accuracy": 97.91,
    }

    return {
        "total_predictions": total_predictions,
        "average_time": avg_time_str,
        "average_time_seconds": avg_time_val,
        "average_coverage": avg_coverage_str,
        "average_coverage_percentage": avg_coverage_val,
        "building_percentage": building_percentage,
        "background_percentage": background_percentage,
        "predictions_per_day": predictions_per_day,
        "model_performance": model_performance,
    }


if __name__ == "__main__":

    print("=" * 50)

    print("Predict Route Loaded Successfully")

    print("=" * 50)
@router.delete("/history/{history_id}")
def delete_history(history_id: str):

    # Read history
    with open(HISTORY_FILE, "r") as f:
        history = json.load(f)

    # Find the record
    item = next(
        (record for record in history if record["id"] == history_id),
        None
    )

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="History record not found"
        )

    # Delete preview and prediction images
    for key in ["original", "prediction"]:

        image_url = item[key]

        filename = os.path.basename(image_url)

        filepath = os.path.join(
            OUTPUT_FOLDER,
            filename
        )

        if os.path.exists(filepath):
            os.remove(filepath)

    # Remove record from history
    history = [
        record
        for record in history
        if record["id"] != history_id
    ]

    # Save updated history
    with open(HISTORY_FILE, "w") as f:
        json.dump(history, f, indent=4)

    return {
        "success": True,
        "message": "History deleted successfully"
    }


@router.get("/sample-tile/{tile_id}")
def get_sample_tile(tile_id: int):
    samples = [
        "117f27df-039a-45ab-9c36-8f7726800978_preview.png",
        "2a16b235-81ac-429e-868d-4629184ca490_preview.png",
        "832c48ca-ddf2-4acb-b3ac-6db2bd462289_preview.png",
    ]
    if 0 <= tile_id < len(samples):
        path = os.path.join(OUTPUT_FOLDER, samples[tile_id])
        if os.path.exists(path):
            return FileResponse(path, media_type="image/png")
    raise HTTPException(status_code=404, detail="Sample tile not found")