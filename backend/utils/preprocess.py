# Preprocessing utilities
import cv2
import numpy as np
import torch

from torchvision import transforms


IMAGE_SIZE = 256


transform = transforms.Compose([
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])


def preprocess_image(image_path):

    image = cv2.imread(image_path)

    if image is None:
        raise FileNotFoundError(f"Image not found: {image_path}")

    image = cv2.cvtColor(
        image,
        cv2.COLOR_BGR2RGB
    )

    original = image.copy()

    image = cv2.resize(
        image,
        (IMAGE_SIZE, IMAGE_SIZE)
    )

    image = transform(image)

    image = image.unsqueeze(0)

    return image, original


if __name__ == "__main__":

    sample_path = "../../dataset/images/1_0.tif"

    image, original = preprocess_image(sample_path)

    print("=" * 50)

    print("Tensor Shape :", image.shape)

    print("Original Shape :", original.shape)

    print("=" * 50)