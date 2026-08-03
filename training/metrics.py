# Evaluation metrics (IoU, Dice, etc.)
import torch


def pixel_accuracy(predictions, targets):

    predictions = torch.sigmoid(predictions)
    predictions = (predictions > 0.5).float()

    correct = (predictions == targets).float().sum()

    total = torch.numel(predictions)

    return (correct / total).item()


def iou_score(predictions, targets, smooth=1e-6):

    predictions = torch.sigmoid(predictions)
    predictions = (predictions > 0.5).float()

    predictions = predictions.view(-1)
    targets = targets.view(-1)

    intersection = (predictions * targets).sum()

    union = predictions.sum() + targets.sum() - intersection

    iou = (intersection + smooth) / (union + smooth)

    return iou.item()


def dice_score(predictions, targets, smooth=1e-6):

    predictions = torch.sigmoid(predictions)
    predictions = (predictions > 0.5).float()

    predictions = predictions.view(-1)
    targets = targets.view(-1)

    intersection = (predictions * targets).sum()

    dice = (
        (2.0 * intersection + smooth)
        /
        (
            predictions.sum()
            + targets.sum()
            + smooth
        )
    )

    return dice.item()


def precision(predictions, targets, smooth=1e-6):

    predictions = torch.sigmoid(predictions)
    predictions = (predictions > 0.5).float()

    tp = (predictions * targets).sum()

    fp = (predictions * (1 - targets)).sum()

    precision = (tp + smooth) / (tp + fp + smooth)

    return precision.item()


def recall(predictions, targets, smooth=1e-6):

    predictions = torch.sigmoid(predictions)
    predictions = (predictions > 0.5).float()

    tp = (predictions * targets).sum()

    fn = ((1 - predictions) * targets).sum()

    recall = (tp + smooth) / (tp + fn + smooth)

    return recall.item()


if __name__ == "__main__":

    prediction = torch.randn(
        2,
        1,
        512,
        512
    )

    target = torch.randint(
        0,
        2,
        (
            2,
            1,
            512,
            512
        )
    ).float()

    print("=" * 50)

    print("Pixel Accuracy :", pixel_accuracy(prediction, target))

    print("IoU Score      :", iou_score(prediction, target))

    print("Dice Score     :", dice_score(prediction, target))

    print("Precision      :", precision(prediction, target))

    print("Recall         :", recall(prediction, target))

    print("=" * 50)