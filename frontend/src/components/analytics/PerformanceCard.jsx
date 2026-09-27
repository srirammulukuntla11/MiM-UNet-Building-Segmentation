import {
  FaBrain,
  FaDatabase,
  FaBolt,
  FaCheckCircle,
} from "react-icons/fa";

export default function PerformanceCard() {
  return (
    <div className="performance-card">

      <h2>🚀 Model Performance</h2>

      <div className="performance-grid">

        <div className="performance-item">
          <FaBrain className="performance-icon" />
          <div>
            <h4>Architecture</h4>
            <p>MiM-UNet</p>
          </div>
        </div>

        <div className="performance-item">
          <FaDatabase className="performance-icon" />
          <div>
            <h4>Dataset</h4>
            <p>WHU Building Dataset</p>
          </div>
        </div>

        <div className="performance-item">
          <FaBolt className="performance-icon" />
          <div>
            <h4>Framework</h4>
            <p>PyTorch + FastAPI</p>
          </div>
        </div>

        <div className="performance-item">
          <FaCheckCircle className="performance-icon" />
          <div>
            <h4>Status</h4>
            <p>Production Ready</p>
          </div>
        </div>

      </div>

      <hr />

      <div className="metrics">

        <div>
          <h3>96.8%</h3>
          <span>Accuracy</span>
        </div>

        <div>
          <h3>0.42 s</h3>
          <span>Avg Time</span>
        </div>

        <div>
          <h3>92.4%</h3>
          <span>IoU Score</span>
        </div>

        <div>
          <h3>94.1%</h3>
          <span>Dice Score</span>
        </div>

      </div>

    </div>
  );
}