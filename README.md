# MiM-UNet Building Segmentation

An end-to-end deep learning system and full-stack web application for automated building footprint segmentation from high-resolution aerial and satellite imagery, featuring **CBAM-enhanced MiM-UNet** inference, **training-free boundary-aware refinement**, **spatial context sensitivity analysis**, and an interactive **React + FastAPI** workspace.

![PyTorch](https://img.shields.io/badge/PyTorch-Deep%20Learning-EE4C2C?logo=pytorch&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend%20API-009688?logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React%2019-Frontend%20UI-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Bundler-646CFF?logo=vite&logoColor=white)
![Dataset](https://img.shields.io/badge/Dataset-WHU%20Building-blue)

---

## Key Features

- **Deep Building Footprint Segmentation (`MiMUNet`)**: U-Net encoder–decoder architecture augmented with **Convolutional Block Attention Modules (CBAM)** at each encoder stage and bottleneck, plus **Residual Blocks** in the bottleneck for rich multi-scale feature extraction.
- **Training-Free Boundary-Aware Refinement**: Post-processing pipeline combining continuous bilinear probability upsampling, **edge-preserving Guided Filtering**, **marker-controlled distance–gradient watershed separation** with conservative bottleneck verification, and stray speckle suppression to sharpen rooflines and separate adjacent merged buildings.
- **Interactive Web Workspace**:
  - **Dashboard**: System overview, live inference telemetry, and workflow summary.
  - **Predict**: Drag-and-drop image upload (including server-side `.tif`/`.tiff` preview conversion), quick-load WHU sample tiles, side-by-side comparison views, opacity overlay, difference maps, zoomed ROI change hotspots, and automatic ground-truth metric scoring (`IoU`, `Boundary F1`, component counts) when matching reference masks exist.
  - **Analytics**: Prediction activity charts, building-vs-background coverage breakdown, WHU test benchmark metrics, plus integrated **Boundary Refinement** and **Spatial Context Analysis** experiment viewers.
  - **History**: Searchable, sortable prediction log with detailed modal inspection and deletion support.
- **Reproducible Experiments**: Standalone experiment suites in `experiments/` evaluating boundary refinement across 30 dense WHU tiles and spatial context sensitivity across 5 WHU test scenes.

---

## Benchmark Performance

Evaluated on the **WHU Building Dataset** test set (**2,416 test images**, `256 × 256` model input resolution):

| Metric | Score |
| :--- | :---: |
| **Pixel Accuracy** | **97.91%** |
| **F1 Score / Dice** | **90.86%** |
| **Recall** | **93.54%** |
| **Precision** | **88.33%** |
| **IoU (Jaccard)** | **83.25%** |

---

## Model & Refinement Architecture

### 1. MiM-UNet Backbone (`backend/model/mim_unet.py`)
- **Encoder**: 4 downsampling stages (`64 → 128 → 256 → 512 → 1024` channels) using `DoubleConv` blocks (`3×3` Conv2d + BatchNorm + ReLU) with `CBAM` channel and spatial attention applied after stages 1–4.
- **Bottleneck**: Two `ResidualBlock(1024)` layers followed by `CBAM(1024)`.
- **Decoder**: 4 bilinear upsampling `Up` blocks with skip connections (`1024 → 512 → 256 → 128 → 64`) and a `1×1` `OutConv` segmentation head.
- **Training Objective & Schedule (`training/train.py`, `training/config.py`)**:
  - Loss: Combined `BCEDiceLoss` (`BCEWithLogitsLoss + DiceLoss`)
  - Optimizer: `Adam` (`lr=1e-4`, `weight_decay=1e-5`) with `ReduceLROnPlateau` (`factor=0.5`, `patience=3`)
  - Input size: `256 × 256` normalized with ImageNet mean/std; `70% / 15% / 15%` train/val/test split (`seed=42`).

### 2. Boundary-Aware Post-Processing (`backend/utils/boundary_refinement.py`)
Standard `256 × 256` hard thresholding followed by nearest-neighbor upscaling introduces staircasing artifacts and merges narrow alleys between adjacent buildings. The refinement module executes four training-free stages:
1. **Continuous Probability Interpolation**: Bilinearly upsamples continuous sigmoid probabilities `P ∈ [0, 1]` from `256 × 256` to the original resolution `(H, W)`.
2. **Radiometric Edge-Guided Filtering**: Applies a fast Guided Filter (`radius=3`, `eps=1e-3`) using the grayscale satellite image as guidance to align probability edges with physical roof boundaries.
3. **Marker-Controlled Distance–Gradient Watershed**: Computes the Euclidean Distance Transform and normalized Sobel gradient magnitude `G_norm`, identifies building cores, and applies a 1-pixel separation cut along watershed saddles only when bottleneck (`D <= 0.65 * D_max`) and physical edge/probability valley conditions hold.
4. **Conservative Cleanup & Speckle Suppression**: Removes spurious isolated noise speckles while preserving valid building footprints.

---

## Experiments Summary

### Experiment 1: Boundary-Aware Refinement (`experiments/boundary_refinement/`)
Evaluated across **30 challenging WHU test tiles** featuring dense residential blocks, narrow alleys, and complex roofs (`tolerance = 2.0 px` for Boundary F1):

| Metric | Original MiM-UNet | Refined Prediction | Delta |
| :--- | :---: | :---: | :---: |
| **Boundary F1** | 26.93% | **28.99%** | **+2.06%** |
| **Precision** | 52.60% | **52.95%** | **+0.35%** |
| **Accuracy** | 72.17% | **72.28%** | **+0.11%** |

- **17 / 30 tiles (56.7%)** showed direct Boundary F1 improvement, with top gains on dense tiles such as `14_0.tif` (**+10.30%**), `14_2.tif` (**+9.29%**), and `18_1.tif` (**+8.90%**).
- See [experiments/boundary_refinement/README.md](experiments/boundary_refinement/README.md) for full methodology, metrics, and 5-panel visualizations.

### Experiment 2: Spatial Context Sensitivity (`experiments/context_analysis/`)
Demonstrates that the trained MiM-UNet pipeline relies on surrounding spatial context by keeping the central `50% × 50%` region pixel-identical while replacing the outer `75%` area with neutral grey (`128`):

| Example | Tile | Changed Pixels (of 65,536) | Prediction Change (%) |
| :--- | :--- | :---: | :---: |
| `Example_1` | `1_0.tif` | 14,867 | **22.69%** |
| `Example_2` | `5_1.tif` | 9,813 | **14.97%** |
| `Example_3` | `10_2.tif` | 2,619 | **4.00%** |
| `Example_4` | `20_0.tif` | 16,825 | **25.67%** |
| `Example_5` | `33_3.tif` | 1,428 | **2.18%** |

- See [experiments/context_analysis/README.md](experiments/context_analysis/README.md) for details and reproducibility instructions.

---

## Project Structure

```text
MiM-UNet-Building-Segmentation/
├── backend/
│   ├── app.py                        # FastAPI entrypoint, static mounts & experiment routes
│   ├── routes/predict.py             # /predict, /history, /analytics, /sample-tile, /preview-image
│   ├── model/
│   │   ├── mim_unet.py               # MiMUNet architecture (DoubleConv + CBAM + ResidualBlock)
│   │   ├── attention.py              # CBAM (ChannelAttention + SpatialAttention)
│   │   ├── blocks.py                 # DoubleConv, ResidualBlock, Down, Up, OutConv
│   │   ├── attention_gate.py         # AttentionGate module
│   │   ├── deep_supervision.py       # DeepSupervisionHead & MultiOutputHead
│   │   └── fusion.py                 # FeatureFusion & MultiScaleFusion
│   ├── utils/
│   │   ├── preprocess.py             # Image loading, RGB conversion, 256×256 resize & normalization
│   │   ├── postprocess.py            # Sigmoid thresholding & mask overlay helpers
│   │   └── boundary_refinement.py    # Guided filter, watershed separation, diff maps & ROI scoring
│   ├── database/history.json         # Persisted prediction history log
│   └── weights/                      # Model checkpoints (.pth files excluded from Git)
├── frontend/
│   ├── src/
│   │   ├── pages/                    # Dashboard, Predict, Analytics, History, About
│   │   ├── components/               # Modular UI components (prediction, analytics, history, layout)
│   │   ├── services/api.js           # Axios API client
│   │   └── styles/                   # Page & component stylesheets
│   ├── package.json
│   └── vite.config.js                # Vite dev proxy for backend routes
├── training/
│   ├── config.py                     # Paths, hyperparameters, split ratios & device config
│   ├── dataset.py                    # BuildingDataset & deterministic 70/15/15 split loader
│   ├── loss.py                       # DiceLoss & BCEDiceLoss
│   ├── metrics.py                    # Pixel accuracy, IoU, Dice, Precision, Recall
│   ├── split_dataset.py              # Dataset splitting utility
│   └── train.py                      # End-to-end training & checkpointing loop
├── experiments/
│   ├── boundary_refinement/          # Refinement evaluation scripts, CSV/JSON results & panels
│   └── context_analysis/             # Context perturbation scripts, CSV/JSON results & panels
├── dataset/
│   ├── images/                       # 204 sample WHU aerial tiles (.tif)
│   └── masks/                        # Matching binary ground-truth masks (.tif)
└── evaluate.py                       # Standalone test-set evaluation script
```

---

## Getting Started

### Prerequisites
- **Python 3.10+** (with PyTorch, FastAPI, Uvicorn, OpenCV, NumPy, SciPy, Pillow, torchvision, tqdm, matplotlib, scikit-learn)
- **Node.js 18+** & **npm**

### 1. Clone the Repository
```bash
git clone https://github.com/srirammulukuntla11/MiM-UNet-Building-Segmentation.git
cd MiM-UNet-Building-Segmentation
```

### 2. Model Weights Setup
Trained `.pth` checkpoints exceed GitHub's 100 MB file limit and are excluded from version control (see [backend/weights/README.md](backend/weights/README.md)).

- Place your trained checkpoint at `backend/weights/best_model.pth`, **or**
- Train a new model from scratch (see [Training & Evaluation](#training--evaluation) below).
- You can switch checkpoints at runtime using the `MODEL_CHECKPOINT` environment variable (e.g., `best_model.pth`, `first_model.pth`, or an absolute path).

### 3. Start the Backend (FastAPI)
Create/activate a Python virtual environment, install dependencies (`torch`, `torchvision`, `fastapi`, `uvicorn`, `opencv-python`, `numpy`, `scipy`, `pillow`, `python-multipart`), and launch the server from `backend/`:

```bash
cd backend
uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```

The API will be available at `http://127.0.0.1:8000` (interactive Swagger docs at `http://127.0.0.1:8000/docs`).

### 4. Start the Frontend (React + Vite)
In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173` or `http://localhost:5174`).

---

## Training & Evaluation

### Train MiM-UNet
Configure hyperparameters in `training/config.py` and run from the project root:
```bash
python training/train.py
```
The best validation checkpoint is saved to `backend/weights/best_model.pth`.

### Evaluate on Dataset
Run standalone evaluation over `dataset/images/` and `dataset/masks/`:
```bash
python evaluate.py
```

### Reproduce Experiments
```bash
# Boundary refinement benchmark (30 tiles)
python experiments/boundary_refinement/run_boundary_refinement.py

# Spatial context sensitivity analysis (5 tiles)
python experiments/context_analysis/run_context_analysis.py --center-fraction 0.50 --fill-value 128
```

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health check |
| `POST` | `/predict` | Upload an aerial/satellite image (`multipart/form-data`) for segmentation, boundary refinement, difference map generation, hotspot ROI extraction, and optional GT evaluation |
| `POST` | `/preview-image` | Convert `.tif`/`.tiff` uploads into browser-renderable PNG previews |
| `GET` | `/sample-tile/{tile_id}` | Serve bundled WHU sample tiles (`0`: `14_0.tif`, `1`: `18_1.tif`, `2`: `1_1.tif`) |
| `GET` | `/history` | Retrieve saved prediction records (newest first) |
| `DELETE` | `/history/{history_id}` | Delete a prediction record and its generated output files |
| `GET` | `/analytics` | Return aggregate usage metrics, daily prediction counts, and WHU benchmark scores |
| `GET` | `/context-analysis` | Serve pre-computed spatial context experiment metrics and visualization URLs |
| `GET` | `/boundary-refinement` | Serve pre-computed boundary refinement benchmark results and comparison panels |
| `GET` | `/active-model` | Inspect the active checkpoint filename, path, compute device, and available `.pth` weights |
