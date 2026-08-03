# MiM-UNet model architecture
import torch
import torch.nn as nn

from blocks import DoubleConv, Down, Up, OutConv, ResidualBlock
from attention import CBAM


class MiMUNet(nn.Module):

    def __init__(self, n_channels=3, n_classes=1):
        super().__init__()

        # ---------------- Encoder ---------------- #

        self.inc = DoubleConv(n_channels, 64)

        self.att1 = CBAM(64)

        self.down1 = Down(64, 128)

        self.att2 = CBAM(128)

        self.down2 = Down(128, 256)

        self.att3 = CBAM(256)

        self.down3 = Down(256, 512)

        self.att4 = CBAM(512)

        self.down4 = Down(512, 1024)

        # ---------------- Bottleneck ---------------- #

        self.res1 = ResidualBlock(1024)

        self.res2 = ResidualBlock(1024)

        self.bottleneck_attention = CBAM(1024)

        # ---------------- Decoder ---------------- #

        self.up1 = Up(1024, 512)

        self.up2 = Up(512, 256)

        self.up3 = Up(256, 128)

        self.up4 = Up(128, 64)

        self.outc = OutConv(64, n_classes)

    def forward(self, x):

        x1 = self.inc(x)
        x1 = self.att1(x1)

        x2 = self.down1(x1)
        x2 = self.att2(x2)

        x3 = self.down2(x2)
        x3 = self.att3(x3)

        x4 = self.down3(x3)
        x4 = self.att4(x4)

        x5 = self.down4(x4)

        x5 = self.res1(x5)
        x5 = self.res2(x5)

        x5 = self.bottleneck_attention(x5)

        x = self.up1(x5, x4)

        x = self.up2(x, x3)

        x = self.up3(x, x2)

        x = self.up4(x, x1)

        logits = self.outc(x)

        return logits


if __name__ == "__main__":

    device = torch.device(
        "cuda" if torch.cuda.is_available() else "cpu"
    )

    model = MiMUNet().to(device)

    x = torch.randn(
        2,
        3,
        512,
        512
    ).to(device)

    y = model(x)

    print("=" * 60)

    print("Model Loaded Successfully")

    print("=" * 60)

    print("Input Shape :", x.shape)

    print("Output Shape:", y.shape)

    total_params = sum(
        p.numel() for p in model.parameters()
    )

    trainable_params = sum(
        p.numel()
        for p in model.parameters()
        if p.requires_grad
    )

    print()

    print(f"Total Parameters     : {total_params:,}")

    print(f"Trainable Parameters : {trainable_params:,}")

    print("=" * 60)