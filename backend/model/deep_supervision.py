import torch
import torch.nn as nn
import torch.nn.functional as F


class DeepSupervisionHead(nn.Module):

    def __init__(self, in_channels, out_channels=1):
        super().__init__()

        self.head = nn.Sequential(

            nn.Conv2d(
                in_channels,
                in_channels // 2,
                kernel_size=3,
                padding=1,
                bias=False
            ),

            nn.BatchNorm2d(in_channels // 2),

            nn.ReLU(inplace=True),

            nn.Conv2d(
                in_channels // 2,
                out_channels,
                kernel_size=1
            )

        )

    def forward(self, x, output_size=None):

        x = self.head(x)

        if output_size is not None:

            x = F.interpolate(
                x,
                size=output_size,
                mode="bilinear",
                align_corners=False
            )

        return x


class MultiOutputHead(nn.Module):

    def __init__(self):
        super().__init__()

        self.ds1 = DeepSupervisionHead(512)

        self.ds2 = DeepSupervisionHead(256)

        self.ds3 = DeepSupervisionHead(128)

        self.ds4 = DeepSupervisionHead(64)

    def forward(self, d1, d2, d3, d4):

        size = d4.shape[2:]

        out1 = self.ds1(d1, size)

        out2 = self.ds2(d2, size)

        out3 = self.ds3(d3, size)

        out4 = self.ds4(d4, size)

        return out1, out2, out3, out4


if __name__ == "__main__":

    d1 = torch.randn(2, 512, 64, 64)

    d2 = torch.randn(2, 256, 128, 128)

    d3 = torch.randn(2, 128, 256, 256)

    d4 = torch.randn(2, 64, 512, 512)

    model = MultiOutputHead()

    o1, o2, o3, o4 = model(
        d1,
        d2,
        d3,
        d4
    )

    print("=" * 60)

    print("Output 1 :", o1.shape)

    print("Output 2 :", o2.shape)

    print("Output 3 :", o3.shape)

    print("Output 4 :", o4.shape)

    print("=" * 60)