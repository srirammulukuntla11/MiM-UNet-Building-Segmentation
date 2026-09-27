import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaChartLine, FaSatellite } from "react-icons/fa";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero-banner">
      <div className="hero-content-left">
        <div className="hero-eyebrow">
          <span className="pulse-dot"></span>
          <span>AI-POWERED GEOSPATIAL ANALYSIS</span>
        </div>

        <h1 className="hero-title">
          Building Segmentation with <span>MiM-UNet</span>
        </h1>

        <p className="hero-description">
          Analyze aerial and satellite imagery using deep learning to automatically
          identify building regions.
        </p>

        <div className="hero-actions">
          <button
            className="hero-btn-primary"
            onClick={() => navigate("/predict")}
          >
            <span>Analyze Image</span>
            <FaArrowRight className="btn-icon" />
          </button>

          <button
            className="hero-btn-secondary"
            onClick={() => navigate("/analytics")}
          >
            <FaChartLine className="btn-icon" />
            <span>View Analytics</span>
          </button>
        </div>
      </div>

      <div className="hero-visual-right">
        <div className="interactive-cv-card">
          <div className="cv-card-header">
            <div className="cv-card-dots">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <div className="cv-card-title">MiM-UNet Building Detection</div>
            <div className="cv-status-tag">Ready</div>
          </div>

          <div className="cv-card-body">
            <div className="cv-satellite-window">
              <div className="cv-aerial-bg">
                <div className="geospatial-grid-overlay"></div>
                
                {/* Detected Building Footprint Polygons */}
                <div className="building-footprint fp-1">
                  <span className="fp-label">Building</span>
                </div>
                <div className="building-footprint fp-2">
                  <span className="fp-label">Building</span>
                </div>
                <div className="building-footprint fp-3">
                  <span className="fp-label">Building</span>
                </div>
                <div className="building-footprint fp-4">
                  <span className="fp-label">Building</span>
                </div>

                <div className="radar-scan-line"></div>
              </div>

              <div className="cv-float-badge">
                <FaSatellite className="float-badge-icon" />
                <div>
                  <div className="badge-name">Aerial Segmentation</div>
                  <div className="badge-meta">Automated Footprint Extraction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}