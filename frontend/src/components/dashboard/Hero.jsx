 // Hero component
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();
  return (
    <motion.div
      className="hero"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="hero-left">
        <h1>🛰 MiM-UNet Building Segmentation</h1>

        <p>
          AI-powered semantic segmentation of satellite imagery using the
          MiM-UNet deep learning architecture.
        </p>

        <div className="hero-buttons">

                <button
            className="primary-btn"
            onClick={() => navigate("/predict")}
        >
            🚀 Start Prediction
        </button>

        <button
            className="secondary-btn"
            onClick={() => navigate("/about")}
        >
            📘 Documentation
        </button>

        </div>
      </div>

      <div className="hero-right">

        <div className="status-card">

          <h2>Backend Status</h2>

          <span className="online-dot"></span>

          <p>FastAPI Server Online</p>

        </div>

      </div>

    </motion.div>
  );
}