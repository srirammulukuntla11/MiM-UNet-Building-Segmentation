# Prediction API route
import os
import sys
import uuid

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

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(OUTPUT_FOLDER, exist_ok=True)

model = MiMUNet()

checkpoint = torch.load(
    WEIGHT_PATH,
    map_location=DEVICE,
    weights_only=False
)

model.load_state_dict(checkpoint)

model.to(DEVICE)

model.eval()


@router.post("/predict")
async def predict(file: UploadFile = File(...)):

    extension = os.path.splitext(file.filename)[1]

    filename = str(uuid.uuid4()) + extension

    upload_path = os.path.join(
        UPLOAD_FOLDER,
        filename
    )

    contents = await file.read()

    with open(upload_path, "wb") as f:
        f.write(contents)

    print("Saved File :", upload_path)

    image, original = preprocess_image(upload_path)

    image = image.to(DEVICE)

    with torch.no_grad():

        prediction = model(image)

    mask = postprocess_mask(
        prediction,
        original.shape
    )

    output_path = os.path.join(
        OUTPUT_FOLDER,
        filename
    )

    cv2.imwrite(
        output_path,
        mask
    )

    return JSONResponse(
        {
            "success": True,
            "mask_path": output_path
        }
    )


if __name__ == "__main__":

    print("=" * 50)

    print("Predict Route Loaded Successfully")

    print("=" * 50)