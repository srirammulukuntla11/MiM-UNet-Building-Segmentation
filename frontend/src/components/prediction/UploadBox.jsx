import { useState, useRef } from "react";
import {
  FaCloudUploadAlt,
  FaTimes,
  FaCheckCircle,
  FaPlay,
  FaExclamationTriangle,
} from "react-icons/fa";
import api from "../../services/api";

export default function UploadBox({
  image,
  setImage,
  setPrediction,
  loading,
  setLoading,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const sampleTiles = [
    {
      id: "sample-1",
      name: "Sample Aerial Tile 1",
      url: "/sample-tile/0",
      filename: "sample_urban_01.png",
    },
    {
      id: "sample-2",
      name: "Sample Aerial Tile 2",
      url: "/sample-tile/1",
      filename: "sample_suburban_02.png",
    },
    {
      id: "sample-3",
      name: "Sample Aerial Tile 3",
      url: "/sample-tile/2",
      filename: "sample_dense_03.png",
    },
  ];

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processSelectedFile(e.target.files[0]);
    }
  };

  const processSelectedFile = (file) => {
    setError(null);
    setImage(file);
    setPrediction(null);
  };

  const handleSelectSample = async (sample) => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get(sample.url, { responseType: "blob" });
      const file = new File([res.data], sample.filename, { type: "image/png" });
      processSelectedFile(file);
    } catch (err) {
      console.error("Error loading sample:", err);
      setError("Unable to load sample tile. Please select or upload a local file.");
    } finally {
      setLoading(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 KB";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  const handleAnalyze = async () => {
    if (!image) {
      setError("Please select an aerial image to analyze.");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", image);

    try {
      const response = await api.post("/predict", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setPrediction(response.data);
    } catch (err) {
      console.error("Prediction Error:", err);
      setError("Inference failed. Please check backend connection and retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-container-card">
      <input
        ref={fileInputRef}
        type="file"
        accept=".tif,.tiff,.png,.jpg,.jpeg"
        onChange={handleFileInputChange}
        hidden
      />

      {/* Main Drag-and-Drop Area */}
      {!image ? (
        <div
          className={`dropzone-area ${isDragging ? "dragging" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="dropzone-icon-box">
            <FaCloudUploadAlt />
          </div>

          <div className="dropzone-headings">
            <h3>Upload Aerial Image</h3>
            <p>Drag &amp; drop here, or <span>Browse files</span></p>
          </div>

          <div className="dropzone-badges">
            <span className="format-tag">PNG</span>
            <span className="format-tag">JPG</span>
            <span className="format-tag">TIFF</span>
          </div>
        </div>
      ) : (
        /* Image Preview & Analyze Action */
        <div className="selected-preview-card">
          <div className="preview-top-bar">
            <div className="file-info-col">
              <span className="file-ready-tag">
                <FaCheckCircle /> Image Loaded
              </span>
              <h4 className="file-name">{image.name}</h4>
              <span className="file-size-meta">{formatFileSize(image.size)}</span>
            </div>

            <button
              type="button"
              className="btn-remove-file"
              onClick={() => {
                setImage(null);
                setPrediction(null);
              }}
              title="Remove image"
            >
              <FaTimes />
              <span>Remove</span>
            </button>
          </div>

          <div className="preview-thumbnail-wrapper">
            <img
              src={URL.createObjectURL(image)}
              alt="Selected Preview"
              className="preview-img"
            />
          </div>

          <div className="preview-actions">
            <button
              type="button"
              className="btn-execute-predict"
              onClick={handleAnalyze}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="btn-spinner"></span>
                  <span>Analyzing image...</span>
                </>
              ) : (
                <>
                  <FaPlay className="btn-icon" />
                  <span>Analyze Image</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="inference-processing-modal">
          <div className="processing-pulse-radar"></div>
          <h4>Analyzing image...</h4>
          <p>Running MiM-UNet segmentation</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="upload-error-alert">
          <FaExclamationTriangle className="alert-icon" />
          <span>{error}</span>
        </div>
      )}

      {/* 1-Click Sample Tiles */}
      {!image && (
        <div className="sample-tiles-section">
          <div className="sample-header">
            <span>Or try a sample aerial tile:</span>
          </div>
          <div className="sample-grid">
            {sampleTiles.map((sample) => (
              <button
                key={sample.id}
                type="button"
                className="sample-tile-card"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleSelectSample(sample);
                }}
                disabled={loading}
              >
                <img
                  src={`http://127.0.0.1:8000${sample.url}`}
                  alt={sample.name}
                  className="sample-thumb"
                />
                <div className="sample-meta">
                  <span className="sample-title">{sample.name}</span>
                  <span className="sample-action">Use Sample →</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}