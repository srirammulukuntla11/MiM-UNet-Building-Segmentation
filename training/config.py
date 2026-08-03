"""
Project Configuration File
MiM-UNet Building Segmentation
"""

import os

# ==========================================================
# Dataset Paths
# ==========================================================

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DATASET_DIR = os.path.join(BASE_DIR, "dataset")

IMAGE_DIR = os.path.join(DATASET_DIR, "images")
MASK_DIR = os.path.join(DATASET_DIR, "masks")


# ==========================================================
# Save Directories
# ==========================================================

WEIGHTS_DIR = os.path.join(BASE_DIR, "backend", "weights")

OUTPUT_DIR = os.path.join(BASE_DIR, "backend", "outputs")


# ==========================================================
# Training Hyperparameters
# ==========================================================

IMAGE_SIZE = 256

BATCH_SIZE = 8

NUM_WORKERS = 2

EPOCHS = 8

LEARNING_RATE = 1e-4

WEIGHT_DECAY = 1e-5


# ==========================================================
# Dataset Split
# ==========================================================

TRAIN_RATIO = 0.70

VAL_RATIO = 0.15

TEST_RATIO = 0.15


# ==========================================================
# Device Configuration
# ==========================================================

import torch

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")


# ==========================================================
# Model Saving
# ==========================================================

MODEL_NAME = "best_model.pth"

MODEL_PATH = os.path.join(
    WEIGHTS_DIR,
    MODEL_NAME
)


# ==========================================================
# Random Seed
# ==========================================================

SEED = 42


# ==========================================================
# Threshold
# ==========================================================

THRESHOLD = 0.5


# ==========================================================
# Create Required Folders Automatically
# ==========================================================

os.makedirs(WEIGHTS_DIR, exist_ok=True)
os.makedirs(OUTPUT_DIR, exist_ok=True)


# ==========================================================
# Print Configuration
# ==========================================================

if __name__ == "__main__":

    print("=" * 50)

    print("MiM-UNet Configuration")

    print("=" * 50)

    print(f"Dataset Directory : {DATASET_DIR}")
    print(f"Image Directory   : {IMAGE_DIR}")
    print(f"Mask Directory    : {MASK_DIR}")

    print(f"Weights Directory : {WEIGHTS_DIR}")
    print(f"Output Directory  : {OUTPUT_DIR}")

    print(f"Image Size        : {IMAGE_SIZE}")
    print(f"Batch Size        : {BATCH_SIZE}")
    print(f"Epochs            : {EPOCHS}")

    print(f"Learning Rate     : {LEARNING_RATE}")

    print(f"Device            : {DEVICE}")

    print("=" * 50)