import { useState } from "react";
import {
  FaDownload,
  FaRedo,
  FaColumns,
  FaLayerGroup,
  FaEye,
  FaClock,
  FaBuilding,
  FaExpand,
} from "react-icons/fa";

export default function ResultViewer({
  prediction,
  onReset,
}) {
  const [activeTab, setActiveTab] = useState("sideBySide"); // 'sideBySide' | 'overlay' | 'mask'
  const [overlayOpacity, setOverlayOpacity] = useState(0.65);

  if (!prediction) return null;

  const downloadImage = async (url, filename) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (e) {
      window.open(url, "_blank");
    }
  };

  return (
    <div className="result-workspace">
      {/* Metrics Row */}
      <div className="result-header-card">
        <div>
          <h2>Segmentation Result</h2>
        </div>

        <div className="result-metrics-row">
          <div className="result-metric-chip">
            <div className="chip-icon coverage">
              <FaBuilding />
            </div>
            <div className="chip-data">
              <span className="chip-label">Building Coverage</span>
              <span className="chip-value">{prediction.coverage || "—"}</span>
            </div>
          </div>

          <div className="result-metric-chip">
            <div className="chip-icon time">
              <FaClock />
            </div>
            <div className="chip-data">
              <span className="chip-label">Inference Time</span>
              <span className="chip-value">{prediction.time || "—"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* View Toolbar */}
      <div className="result-toolbar">
        <div className="view-mode-tabs">
          <button
            className={`view-tab ${activeTab === "sideBySide" ? "active" : ""}`}
            onClick={() => setActiveTab("sideBySide")}
          >
            <FaColumns className="tab-icon" />
            <span>Side by Side</span>
          </button>

          <button
            className={`view-tab ${activeTab === "overlay" ? "active" : ""}`}
            onClick={() => setActiveTab("overlay")}
          >
            <FaLayerGroup className="tab-icon" />
            <span>Overlay</span>
          </button>

          <button
            className={`view-tab ${activeTab === "mask" ? "active" : ""}`}
            onClick={() => setActiveTab("mask")}
          >
            <FaEye className="tab-icon" />
            <span>Mask Only</span>
          </button>
        </div>

        {activeTab === "overlay" && (
          <div className="overlay-slider-control">
            <span className="slider-label">Opacity: {Math.round(overlayOpacity * 100)}%</span>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.05"
              value={overlayOpacity}
              onChange={(e) => setOverlayOpacity(parseFloat(e.target.value))}
              className="opacity-range"
            />
          </div>
        )}

        <div className="result-actions-group">
          <button
            className="btn-download-mask"
            onClick={() =>
              downloadImage(
                prediction.mask_url,
                `mim_unet_mask_${Date.now()}.png`
              )
            }
          >
            <FaDownload />
            <span>Download Mask</span>
          </button>

          <button className="btn-analyze-another" onClick={onReset}>
            <FaRedo />
            <span>Analyze Another</span>
          </button>
        </div>
      </div>

      {/* Visual Canvas */}
      <div className="result-display-canvas">
        {activeTab === "sideBySide" && (
          <div className="side-by-side-grid">
            <div className="image-panel">
              <div className="panel-header">
                <h4>Original Image</h4>
                <a
                  href={prediction.preview_url}
                  target="_blank"
                  rel="noreferrer"
                  className="panel-expand"
                  title="Open full image"
                >
                  <FaExpand />
                </a>
              </div>
              <div className="panel-image-wrapper">
                <img
                  src={prediction.preview_url}
                  alt="Original Aerial Tile"
                  className="result-img"
                />
              </div>
            </div>

            <div className="image-panel">
              <div className="panel-header">
                <h4>Segmentation Mask</h4>
                <a
                  href={prediction.mask_url}
                  target="_blank"
                  rel="noreferrer"
                  className="panel-expand"
                  title="Open full mask"
                >
                  <FaExpand />
                </a>
              </div>
              <div className="panel-image-wrapper">
                <img
                  src={prediction.mask_url}
                  alt="Predicted Mask"
                  className="result-img mask-img"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "overlay" && (
          <div className="overlay-inspection-panel">
            <div className="panel-header">
              <h4>Overlay Visualization</h4>
            </div>
            <div className="overlay-stage-wrapper">
              <img
                src={prediction.preview_url}
                alt="Base Aerial Tile"
                className="overlay-base-img"
              />
              <img
                src={prediction.mask_url}
                alt="Footprint Overlay"
                className="overlay-mask-img"
                style={{
                  opacity: overlayOpacity,
                }}
              />
            </div>
          </div>
        )}

        {activeTab === "mask" && (
          <div className="single-mask-panel">
            <div className="panel-header">
              <h4>Building Mask</h4>
            </div>
            <div className="single-mask-wrapper">
              <img
                src={prediction.mask_url}
                alt="Binary Mask"
                className="single-mask-img"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
