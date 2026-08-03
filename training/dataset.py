import os
import random
from PIL import Image

import torch
from torch.utils.data import Dataset
from torchvision import transforms

from config import (
    IMAGE_DIR,
    MASK_DIR,
    IMAGE_SIZE,
    TRAIN_RATIO,
    VAL_RATIO,
    SEED
)


class BuildingDataset(Dataset):

    def __init__(self, image_list):

        self.image_list = image_list

        self.image_transform = transforms.Compose([
            transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
            transforms.ToTensor(),
            transforms.Normalize(
                mean=[0.485, 0.456, 0.406],
                std=[0.229, 0.224, 0.225]
            )
        ])

        self.mask_transform = transforms.Compose([
            transforms.Resize(
                (IMAGE_SIZE, IMAGE_SIZE),
                interpolation=Image.NEAREST
            ),
            transforms.ToTensor()
        ])

    def __len__(self):
        return len(self.image_list)

    def __getitem__(self, idx):

        filename = self.image_list[idx]

        image_path = os.path.join(IMAGE_DIR, filename)
        mask_path = os.path.join(MASK_DIR, filename)

        image = Image.open(image_path)

        if image.mode != "RGB":
            image = image.convert("RGB")

        mask = Image.open(mask_path)

        if mask.mode != "L":
            mask = mask.convert("L")

        image = self.image_transform(image)
        mask = self.mask_transform(mask)

        mask = (mask > 0.5).float()

        return image, mask


def get_dataset_splits():

    random.seed(SEED)

    image_files = sorted([
        f for f in os.listdir(IMAGE_DIR)
        if f.lower().endswith((".png", ".jpg", ".jpeg", ".tif", ".tiff"))
    ])

    random.shuffle(image_files)

    total = len(image_files)

    train_size = int(TRAIN_RATIO * total)
    val_size = int(VAL_RATIO * total)

    train_files = image_files[:train_size]

    val_files = image_files[
        train_size:train_size + val_size
    ]

    test_files = image_files[
        train_size + val_size:
    ]

    return train_files, val_files, test_files


if __name__ == "__main__":

    train_files, val_files, test_files = get_dataset_splits()

    print("=" * 50)
    print("Dataset Loaded Successfully")
    print("=" * 50)

    print("Total Images      :", len(train_files) + len(val_files) + len(test_files))
    print("Training Images   :", len(train_files))
    print("Validation Images :", len(val_files))
    print("Testing Images    :", len(test_files))

    if len(train_files) == 0:
        print("\nERROR: No images found!")
        print("Check:")
        print("1. dataset/images contains .tif files")
        print("2. dataset/masks contains matching .tif files")
        exit()

    train_dataset = BuildingDataset(train_files)

    image, mask = train_dataset[0]

    print("\nImage Shape :", image.shape)
    print("Mask Shape  :", mask.shape)

    print("=" * 50)