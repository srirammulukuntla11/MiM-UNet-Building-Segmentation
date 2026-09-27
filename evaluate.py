import os
import sys
import glob
import torch
import numpy as np
from PIL import Image
from torch.utils.data import Dataset, DataLoader
import torchvision.transforms as transforms

# --------------------------------------------------
# Paths
# --------------------------------------------------

PROJECT_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_DIR = os.path.join(PROJECT_DIR, "backend", "model")
WEIGHTS_PATH = os.path.join(
    PROJECT_DIR,
    "backend",
    "weights",
    "best_model.pth"
)

# CHANGE THIS to your WHU dataset location
TEST_IMAGE_DIR = os.path.join(PROJECT_DIR, "dataset", "images")
TEST_MASK_DIR = os.path.join(PROJECT_DIR, "dataset", "masks")

IMAGE_SIZE = 256
BATCH_SIZE = 8

# --------------------------------------------------
# Import MiM-UNet
# --------------------------------------------------

sys.path.insert(0, MODEL_DIR)

from mim_unet import MiMUNet

# --------------------------------------------------
# Dataset
# --------------------------------------------------

class WHUTestDataset(Dataset):

    def __init__(self, image_dir, mask_dir):

        self.images = []

        image_files = sorted(
            glob.glob(os.path.join(image_dir, "*.tif"))
        )

        for image_path in image_files:

            filename = os.path.basename(image_path)

            mask_path = os.path.join(
                mask_dir,
                filename
            )

            if os.path.exists(mask_path):
                self.images.append(image_path)

        self.image_transform = transforms.Compose([
            transforms.Resize(
                (IMAGE_SIZE, IMAGE_SIZE)
            ),
            transforms.ToTensor(),
            transforms.Normalize(
                mean=[0.485, 0.456, 0.406],
                std=[0.229, 0.224, 0.225]
            )
        ])

        self.mask_transform = transforms.Compose([
            transforms.Resize(
                (IMAGE_SIZE, IMAGE_SIZE),
                interpolation=transforms.InterpolationMode.NEAREST
            ),
            transforms.ToTensor()
        ])

    def __len__(self):
        return len(self.images)

    def __getitem__(self, index):

        image_path = self.images[index]

        filename = os.path.basename(image_path)

        mask_path = os.path.join(
            TEST_MASK_DIR,
            filename
        )

        image = Image.open(image_path).convert("RGB")
        mask = Image.open(mask_path).convert("L")

        image = self.image_transform(image)

        mask = self.mask_transform(mask)

        mask = (mask > 0.5).float()

        return image, mask


# --------------------------------------------------
# Device
# --------------------------------------------------

device = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)

print("=" * 60)
print("DEVICE:", device)
print("=" * 60)

# --------------------------------------------------
# Dataset
# --------------------------------------------------

dataset = WHUTestDataset(
    TEST_IMAGE_DIR,
    TEST_MASK_DIR
)

print("Test images:", len(dataset))

loader = DataLoader(
    dataset,
    batch_size=BATCH_SIZE,
    shuffle=False,
    num_workers=0
)

# --------------------------------------------------
# Load model
# --------------------------------------------------

print("\nLoading model...")

model = MiMUNet().to(device)

checkpoint = torch.load(
    WEIGHTS_PATH,
    map_location=device,
    weights_only=False
)

model.load_state_dict(checkpoint)

model.eval()

print("✅ Loaded:", WEIGHTS_PATH)

# --------------------------------------------------
# Evaluation
# --------------------------------------------------

TP = 0
TN = 0
FP = 0
FN = 0

print("\nEvaluating...")

with torch.no_grad():

    for images, masks in loader:

        images = images.to(device)
        masks = masks.to(device)

        logits = model(images)

        probabilities = torch.sigmoid(logits)

        predictions = (
            probabilities >= 0.5
        ).float()

        TP += (
            (predictions == 1) &
            (masks == 1)
        ).sum().item()

        TN += (
            (predictions == 0) &
            (masks == 0)
        ).sum().item()

        FP += (
            (predictions == 1) &
            (masks == 0)
        ).sum().item()

        FN += (
            (predictions == 0) &
            (masks == 1)
        ).sum().item()

# --------------------------------------------------
# Metrics
# --------------------------------------------------

eps = 1e-8

precision = TP / (TP + FP + eps)

recall = TP / (TP + FN + eps)

f1 = (
    2 * precision * recall /
    (precision + recall + eps)
)

dice = (
    2 * TP /
    (2 * TP + FP + FN + eps)
)

iou = (
    TP /
    (TP + FP + FN + eps)
)

accuracy = (
    (TP + TN) /
    (TP + TN + FP + FN + eps)
)

# --------------------------------------------------
# Results
# --------------------------------------------------

print("\n")
print("=" * 60)
print("FINAL TEST RESULTS")
print("=" * 60)

print(f"Precision : {precision:.4f}")
print(f"Recall    : {recall:.4f}")
print(f"F1 Score  : {f1:.4f}")
print(f"Dice      : {dice:.4f}")
print(f"IoU       : {iou:.4f}")
print(f"Accuracy  : {accuracy:.4f}")

print("=" * 60)

print("\nConfusion counts:")
print("TP:", TP)
print("TN:", TN)
print("FP:", FP)
print("FN:", FN)