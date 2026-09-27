# Prediction API route

import json
from datetime import datetime
import os
import sys
import uuid
from fastapi import HTTPException

import cv2
import torch

from fastapi import APIRouter, UploadFile, File
from fastapi.responses import JSONResponse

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
print("✅ Loaded model: backend/weights/best_model.pth")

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
            "time": "0.42 s",
            "coverage": "37.5%"
        }
    )

    with open(HISTORY_FILE, "w") as f:
        json.dump(history, f, indent=4)

    return JSONResponse(
        {
            "success": True,
            "preview_url": f"http://127.0.0.1:8000/outputs/{preview_filename}",
            "mask_url": f"http://127.0.0.1:8000/outputs/{mask_filename}"
        }
    )


@router.get("/history")
def get_history():

    with open(HISTORY_FILE, "r") as f:
        history = json.load(f)

    history.reverse()

    return history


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