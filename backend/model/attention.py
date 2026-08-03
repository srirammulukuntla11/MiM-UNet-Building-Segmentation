import torch
import torch.nn as nn


class ChannelAttention(nn.Module):

    def __init__(self, channels, reduction=16):
        super().__init__()

        self.avg_pool = nn.AdaptiveAvgPool2d(1)
        self.max_pool = nn.AdaptiveMaxPool2d(1)

        self.fc = nn.Sequential(
            nn.Conv2d(channels, channels // reduction, 1, bias=False),
            nn.ReLU(inplace=True),
            nn.Conv2d(channels // reduction, channels, 1, bias=False)
        )

        self.sigmoid = nn.Sigmoid()

    def forward(self, x):

        avg = self.fc(self.avg_pool(x))
        max_ = self.fc(self.max_pool(x))

        attention = self.sigmoid(avg + max_)

        return x * attention


class SpatialAttention(nn.Module):

    def __init__(self, kernel_size=7):
        super().__init__()

        self.conv = nn.Conv2d(
            2,
            1,
            kernel_size=kernel_size,
            padding=kernel_size // 2,
            bias=False
        )

        self.sigmoid = nn.Sigmoid()

    def forward(self, x):

        avg = torch.mean(x, dim=1, keepdim=True)

        max_, _ = torch.max(x, dim=1, keepdim=True)

        attention = torch.cat([avg, max_], dim=1)

        attention = self.conv(attention)

        attention = self.sigmoid(attention)

        return x * attention


class CBAM(nn.Module):

    def __init__(self, channels):
        super().__init__()

        self.channel_attention = ChannelAttention(channels)

        self.spatial_attention = SpatialAttention()

    def forward(self, x):

        x = self.channel_attention(x)

        x = self.spatial_attention(x)

        return x


if __name__ == "__main__":

    x = torch.randn(
        2,
        64,
        512,
        512
    )

    model = CBAM(64)

    y = model(x)

    print("=" * 50)

    print("Input Shape :", x.shape)

    print("Output Shape:", y.shape)

    print("=" * 50)