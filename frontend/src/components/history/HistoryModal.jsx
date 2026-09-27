import { useState, useEffect } from "react";
import { FaTimes, FaDownload, FaExternalLinkAlt } from "react-icons/fa";

export default function HistoryModal({ item, onClose }) {
  const [activeTab, setActiveTab] = useState("side"); // 'side' | 'overlay' | 'mask'
  const [overlayOpacity, setOverlayOpacity] = useState(0.65);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  return (
    <div className="history-modal-backdrop" onClick={onClose}>
      <div className="history-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="history-modal-header">
          <div className="modal-header-info">
            <h3 className="modal-title">Prediction Result</h3>
            <div className="modal-meta-row">
              <span className="modal-meta-item">
                Building Coverage: <strong>{item.coverage || "0.0%"}</strong>
              </span>
              <span className="modal-meta-divider">·</span>
              <span className="modal-meta-item">
                Inference Time: <strong>{item.time || "0.00 s"}</strong>
              </span>
              <span className="modal-meta-divider">·</span>
              <span className="modal-meta-item">
                Date: <strong>{item.date || "Unknown"}</strong>
              </span>
            </div>
          </div>

          <button onClick={onClose} className="modal-close-btn" title="Close" aria-label="Close modal">
            <FaTimes />
          </button>
        </div>

        {/* View Mode Segmented Control */}
        <div className="modal-tabs-toolbar">
          <div className="modal-segmented-control">
            <button
              onClick={() => setActiveTab("side")}
              className={`modal-segment-btn ${activeTab === "side" ? "active" : ""}`}
            >
              Side by Side
            </button>
            <button
              onClick={() => setActiveTab("overlay")}
              className={`modal-segment-btn ${activeTab === "overlay" ? "active" : ""}`}
            >
              Overlay
            </button>
            <button
              onClick={() => setActiveTab("mask")}
              className={`modal-segment-btn ${activeTab === "mask" ? "active" : ""}`}
            >
              Mask Only
            </button>
          </div>

          {activeTab === "overlay" && (
            <div className="modal-opacity-control">
              <span>Opacity: {Math.round(overlayOpacity * 100)}%</span>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.05"
                value={overlayOpacity}
                onChange={(e) => setOverlayOpacity(parseFloat(e.target.value))}
              />
            </div>
          )}
        </div>

        {/* Image Content Area */}
        <div className="modal-image-area">
          {activeTab === "side" && (
            <div className="modal-side-by-side">
              <div className="modal-image-box">
                <span className="modal-image-label">Original</span>
                <div className="modal-image-wrapper">
                  <img src={item.original} alt="Original Aerial" />
                </div>
              </div>

              <div className="modal-image-box">
                <span className="modal-image-label">Mask</span>
                <div className="modal-image-wrapper mask">
                  <img src={item.prediction} alt="Predicted Mask" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "overlay" && (
            <div className="modal-overlay-single">
              <div className="modal-image-box full">
                <span className="modal-image-label">Overlay</span>
                <div className="modal-image-wrapper overlay">
                  <img src={item.original} alt="Original Tile" className="base-layer" />
                  <img
                    src={item.prediction}
                    alt="Mask Layer"
                    className="mask-layer"
                    style={{ opacity: overlayOpacity }}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "mask" && (
            <div className="modal-mask-single">
              <div className="modal-image-box full">
                <span className="modal-image-label">Mask</span>
                <div className="modal-image-wrapper mask">
                  <img src={item.prediction} alt="Predicted Mask" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="history-modal-footer">
          <a
            href={item.original}
            target="_blank"
            rel="noreferrer"
            className="modal-action-btn secondary"
          >
            <FaExternalLinkAlt />
            <span>Open Aerial Image</span>
          </a>

          <a
            href={item.prediction}
            download={`mim_unet_mask_${item.id.slice(0, 8)}.png`}
            target="_blank"
            rel="noreferrer"
            className="modal-action-btn primary"
          >
            <FaDownload />
            <span>Download Mask</span>
          </a>
        </div>
      </div>
    </div>
  );
}
