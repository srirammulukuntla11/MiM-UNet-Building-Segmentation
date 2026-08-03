# Postprocessing utilities
import cv2
import numpy as np
import torch


def postprocess_mask(prediction, original_shape):

    prediction = torch.sigmoid(prediction)

    prediction = prediction.squeeze()

    prediction = prediction.cpu().numpy()

    prediction = (prediction > 0.5).astype(np.uint8)

    prediction = prediction * 255

    height = original_shape[0]
    width = original_shape[1]

    prediction = cv2.resize(
        prediction,
        (width, height),
        interpolation=cv2.INTER_NEAREST
    )

    return prediction


def overlay_mask(original_image, mask):

    if len(mask.shape) == 2:

        mask = cv2.cvtColor(
            mask,
            cv2.COLOR_GRAY2BGR
        )

    green = np.zeros_like(mask)

    green[:, :, 1] = mask[:, :, 1]

    overlay = cv2.addWeighted(
        original_image,
        0.7,
        green,
        0.3,
        0
    )

    return overlay


if __name__ == "__main__":

    dummy_output = torch.randn(
        1,
        1,
        256,
        256
    )

    original_shape = (
        512,
        512,
        3
    )

    mask = postprocess_mask(
        dummy_output,
        original_shape
    )

    print("=" * 50)

    print("Mask Shape :", mask.shape)

    print("Unique Values :", np.unique(mask))

    print("=" * 50)