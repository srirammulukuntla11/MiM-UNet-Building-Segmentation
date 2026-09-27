import { useState } from "react";
import UploadBox from "../components/prediction/UploadBox";
import ResultViewer from "../components/prediction/ResultViewer";

export default function Predict() {
  const [image, setImage] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleReset = () => {
    setImage(null);
    setPrediction(null);
  };

  return (
    <div className="predict-page-container">
      {/* Page Header */}
      <div className="ui-page-header">
        <span className="ui-eyebrow">NEURAL INFERENCE WORKSPACE</span>
        <h1>Building Segmentation</h1>
        <p>
          Upload high-resolution aerial or satellite imagery to automatically extract building footprints with pixel-level precision.
        </p>
      </div>

      {/* Main Analysis Stage */}
      <div className="predict-stage-layout">
        {!prediction ? (
          <UploadBox
            image={image}
            setImage={setImage}
            setPrediction={setPrediction}
            loading={loading}
            setLoading={setLoading}
          />
        ) : (
          <ResultViewer
            prediction={prediction}
            originalFile={image}
            onReset={handleReset}
          />
        )}
      </div>
    </div>
  );
}