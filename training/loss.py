# Loss functions
import torch
import torch.nn as nn


class DiceLoss(nn.Module):

    def __init__(self, smooth=1):
        super(DiceLoss, self).__init__()
        self.smooth = smooth

    def forward(self, predictions, targets):

        predictions = torch.sigmoid(predictions)

        predictions = predictions.view(-1)
        targets = targets.view(-1)

        intersection = (predictions * targets).sum()

        dice = (
            (2.0 * intersection + self.smooth)
            /
            (
                predictions.sum()
                + targets.sum()
                + self.smooth
            )
        )

        return 1 - dice


class BCEDiceLoss(nn.Module):

    def __init__(self):

        super(BCEDiceLoss, self).__init__()

        self.bce = nn.BCEWithLogitsLoss()

        self.dice = DiceLoss()

    def forward(self, predictions, targets):

        bce_loss = self.bce(predictions, targets)

        dice_loss = self.dice(predictions, targets)

        total_loss = bce_loss + dice_loss

        return total_loss


if __name__ == "__main__":

    prediction = torch.randn(2, 1, 512, 512)

    target = torch.randint(
        0,
        2,
        (2, 1, 512, 512)
    ).float()

    criterion = BCEDiceLoss()

    loss = criterion(
        prediction,
        target
    )

    print("=" * 50)
    print("Loss Function Working Successfully")
    print("=" * 50)
    print("Loss :", loss.item())