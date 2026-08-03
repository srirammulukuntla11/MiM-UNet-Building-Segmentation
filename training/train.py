# Model training script
import os
import sys

sys.path.append(
    os.path.join(
        os.path.dirname(__file__),
        "..",
        "backend",
        "model"
    )
)

import torch
import torch.optim as optim

from torch.utils.data import DataLoader

from tqdm import tqdm

from dataset import (
    BuildingDataset,
    get_dataset_splits
)

from loss import BCEDiceLoss

from metrics import (
    dice_score,
    iou_score
)

from config import *

from mim_unet import MiMUNet


# ============================================
# Dataset
# ============================================

train_files, val_files, test_files = get_dataset_splits()

train_dataset = BuildingDataset(train_files)

val_dataset = BuildingDataset(val_files)

test_dataset = BuildingDataset(test_files)


# ============================================
# DataLoader
# ============================================

train_loader = DataLoader(

    train_dataset,

    batch_size=BATCH_SIZE,

    shuffle=True,

    num_workers=NUM_WORKERS,

    pin_memory=False

)

val_loader = DataLoader(

    val_dataset,

    batch_size=BATCH_SIZE,

    shuffle=False,

    num_workers=NUM_WORKERS,

    pin_memory=False

)

test_loader = DataLoader(

    test_dataset,

    batch_size=BATCH_SIZE,

    shuffle=False,

    num_workers=NUM_WORKERS,

    pin_memory=False


)


# ============================================
# Model
# ============================================

model = MiMUNet()

model = model.to(DEVICE)


# ============================================
# Loss
# ============================================

criterion = BCEDiceLoss()


# ============================================
# Optimizer
# ============================================

optimizer = optim.Adam(

    model.parameters(),

    lr=LEARNING_RATE,

    weight_decay=WEIGHT_DECAY

)


# ============================================
# Scheduler
# ============================================

scheduler = optim.lr_scheduler.ReduceLROnPlateau(

    optimizer,

    mode="min",

    factor=0.5,

    patience=3

)


# ============================================
# Best Loss
# ============================================

best_loss = float("inf")
# ============================================
# Training Function
# ============================================

def train_one_epoch(epoch):

    model.train()

    running_loss = 0.0

    running_dice = 0.0

    running_iou = 0.0

    progress_bar = tqdm(
        train_loader,
        desc=f"Epoch {epoch+1}/{EPOCHS}"
    )

    for images, masks in progress_bar:

        images = images.to(DEVICE)

        masks = masks.to(DEVICE)

        optimizer.zero_grad()

        outputs = model(images)

        loss = criterion(outputs, masks)

        loss.backward()

        optimizer.step()

        running_loss += loss.item()

        running_dice += dice_score(outputs, masks)

        running_iou += iou_score(outputs, masks)

        progress_bar.set_postfix({

            "Loss": f"{loss.item():.4f}",

            "Dice": f"{running_dice/(progress_bar.n+1):.4f}",

            "IoU": f"{running_iou/(progress_bar.n+1):.4f}"

        })

    epoch_loss = running_loss / len(train_loader)

    epoch_dice = running_dice / len(train_loader)

    epoch_iou = running_iou / len(train_loader)

    return epoch_loss, epoch_dice, epoch_iou


# ============================================
# Validation Function
# ============================================

def validate():

    model.eval()

    running_loss = 0.0

    running_dice = 0.0

    running_iou = 0.0

    with torch.no_grad():

        for images, masks in val_loader:

            images = images.to(DEVICE)

            masks = masks.to(DEVICE)

            outputs = model(images)

            loss = criterion(outputs, masks)

            running_loss += loss.item()

            running_dice += dice_score(outputs, masks)

            running_iou += iou_score(outputs, masks)

    val_loss = running_loss / len(val_loader)

    val_dice = running_dice / len(val_loader)

    val_iou = running_iou / len(val_loader)

    return val_loss, val_dice, val_iou
# ============================================
# Save Best Model
# ============================================

def save_model(val_loss):

    global best_loss

    if val_loss < best_loss:

        best_loss = val_loss

        torch.save(
            model.state_dict(),
            MODEL_PATH
        )

        print()

        print("=" * 60)

        print("Best Model Saved Successfully")

        print("Model Path :", MODEL_PATH)

        print("=" * 60)


# ============================================
# Test Function
# ============================================

def test():

    model.eval()

    running_dice = 0.0

    running_iou = 0.0

    with torch.no_grad():

        for images, masks in test_loader:

            images = images.to(DEVICE)

            masks = masks.to(DEVICE)

            outputs = model(images)

            running_dice += dice_score(outputs, masks)

            running_iou += iou_score(outputs, masks)

    running_dice /= len(test_loader)

    running_iou /= len(test_loader)

    print()

    print("=" * 60)

    print("Test Results")

    print("=" * 60)

    print(f"Dice Score : {running_dice:.4f}")

    print(f"IoU Score  : {running_iou:.4f}")

    print("=" * 60)


# ============================================
# Main
# ============================================

def main():

    print("=" * 60)

    print("Training Started")

    print("=" * 60)

    for epoch in range(EPOCHS):

        train_loss, train_dice, train_iou = train_one_epoch(epoch)

        val_loss, val_dice, val_iou = validate()

        scheduler.step(val_loss)

        save_model(val_loss)

        print()

        print("-" * 60)

        print(f"Epoch {epoch+1}/{EPOCHS}")

        print("-" * 60)

        print(f"Train Loss : {train_loss:.4f}")
        print(f"Train Dice : {train_dice:.4f}")
        print(f"Train IoU  : {train_iou:.4f}")

        print()

        print(f"Val Loss   : {val_loss:.4f}")
        print(f"Val Dice   : {val_dice:.4f}")
        print(f"Val IoU    : {val_iou:.4f}")

        print("-" * 60)

    print()

    print("=" * 60)

    print("Training Completed")

    print("=" * 60)

    test()


if __name__ == "__main__":

    main()