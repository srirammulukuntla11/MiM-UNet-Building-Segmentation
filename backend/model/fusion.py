import torch
import torch.nn as nn


class FeatureFusion(nn.Module):

    def __init__(self, in_channels1, in_channels2, out_channels):
        super().__init__()

        self.fusion = nn.Sequential(

            nn.Conv2d(
                in_channels1 + in_channels2,
                out_channels,
                kernel_size=3,
                padding=1,
                bias=False
            ),

            nn.BatchNorm2d(out_channels),

            nn.ReLU(inplace=True),

            nn.Conv2d(
                out_channels,
                out_channels,
                kernel_size=3,
                padding=1,
                bias=False
            ),

            nn.BatchNorm2d(out_channels),

            nn.ReLU(inplace=True)

        )

    def forward(self, x1, x2):

        x = torch.cat(
            [x1, x2],
            dim=1
        )

        x = self.fusion(x)

        return x


class MultiScaleFusion(nn.Module):

    def __init__(self, channels):
        super().__init__()

        self.conv3 = nn.Conv2d(
            channels,
            channels,
            kernel_size=3,
            padding=1,
            bias=False
        )

        self.conv5 = nn.Conv2d(
            channels,
            channels,
            kernel_size=5,
            padding=2,
            bias=False
        )

        self.conv7 = nn.Conv2d(
            channels,
            channels,
            kernel_size=7,
            padding=3,
            bias=False
        )

        self.bn = nn.BatchNorm2d(channels)

        self.relu = nn.ReLU(inplace=True)

    def forward(self, x):

        x3 = self.conv3(x)

        x5 = self.conv5(x)

        x7 = self.conv7(x)

        out = x3 + x5 + x7

        out = self.bn(out)

        out = self.relu(out)

        return out


if __name__ == "__main__":

    x1 = torch.randn(
        2,
        256,
        64,
        64
    )

    x2 = torch.randn(
        2,
        256,
        64,
        64
    )

    fusion = FeatureFusion(
        256,
        256,
        256
    )

    y = fusion(x1, x2)

    print("=" * 60)

    print("Feature Fusion")

    print("Input 1 :", x1.shape)

    print("Input 2 :", x2.shape)

    print("Output  :", y.shape)

    print("=" * 60)

    ms = MultiScaleFusion(256)

    z = ms(y)

    print()

    print("Multi Scale Output :", z.shape)

    print("=" * 60)