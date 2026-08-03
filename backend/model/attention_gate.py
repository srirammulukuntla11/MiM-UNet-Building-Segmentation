import torch
import torch.nn as nn


class AttentionGate(nn.Module):

    def __init__(self, F_g, F_l, F_int):
        super().__init__()

        self.W_g = nn.Sequential(
            nn.Conv2d(F_g, F_int, kernel_size=1, bias=False),
            nn.BatchNorm2d(F_int)
        )

        self.W_x = nn.Sequential(
            nn.Conv2d(F_l, F_int, kernel_size=1, bias=False),
            nn.BatchNorm2d(F_int)
        )

        self.psi = nn.Sequential(
            nn.Conv2d(F_int, 1, kernel_size=1, bias=False),
            nn.BatchNorm2d(1),
            nn.Sigmoid()
        )

        self.relu = nn.ReLU(inplace=True)

    def forward(self, g, x):

        g1 = self.W_g(g)

        x1 = self.W_x(x)

        psi = self.relu(g1 + x1)

        psi = self.psi(psi)

        return x * psi


if __name__ == "__main__":

    gate = torch.randn(2, 256, 64, 64)

    skip = torch.randn(2, 256, 64, 64)

    model = AttentionGate(
        F_g=256,
        F_l=256,
        F_int=128
    )

    out = model(gate, skip)

    print("=" * 50)

    print("Gate Shape :", gate.shape)

    print("Skip Shape :", skip.shape)

    print("Output Shape :", out.shape)

    print("=" * 50)