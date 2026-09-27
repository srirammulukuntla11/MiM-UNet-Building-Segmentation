import { useState } from "react";
import { FaDownload, FaTrash, FaEye, FaClock, FaCalendarAlt } from "react-icons/fa";
import api from "../../services/api";

export default function HistoryCards({ items, refreshHistory, onSelectPreview }) {
  return (
    <div className="history-cards-grid">
      {items.map((item) => (
        <HistoryCardItem
          key={item.id}
          item={item}
          refreshHistory={refreshHistory}
          onSelectPreview={() => onSelectPreview(item)}
        />
      ))}
    </div>
  );
}

function HistoryCardItem({ item, refreshHistory, onSelectPreview }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (e) => {
    e.stopPropagation();
    const confirmed = window.confirm("Are you sure you want to delete this prediction?");
    if (!confirmed) return;

    setDeleting(true);
    try {
      await api.delete(`/history/${item.id}`);
      refreshHistory();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete record.");
      setDeleting(false);
    }
  };

  const numCoverage = parseFloat(item.coverage) || 0;
  let coverageBadgeClass = "low";
  if (numCoverage >= 35) coverageBadgeClass = "high";
  else if (numCoverage >= 15) coverageBadgeClass = "medium";

  return (
    <div className={`history-grid-card ${deleting ? "deleting" : ""}`}>
      {/* Top Image Comparison Preview */}
      <div className="card-images-split" onClick={onSelectPreview} title="Click to inspect">
        <div className="card-img-half">
          <img src={item.original} alt="Aerial Tile" loading="lazy" />
          <span className="card-img-badge">Aerial</span>
        </div>
        <div className="card-img-half">
          <img src={item.prediction} alt="Predicted Mask" loading="lazy" />
          <span className="card-img-badge mask">Mask</span>
        </div>
        <div className="card-hover-overlay">
          <FaEye />
          <span>Inspect Comparison</span>
        </div>
      </div>

      {/* Card Info Body */}
      <div className="card-meta-body">
        <div className="card-meta-row">
          <div className={`coverage-pill ${coverageBadgeClass}`}>
            <span className="pill-dot"></span>
            <span className="pill-val">{item.coverage || "0.0%"}</span>
          </div>

          <div className="latency-chip">
            <FaClock className="latency-icon" />
            <span>{item.time || "0.00 s"}</span>
          </div>
        </div>

        <div className="card-date-row">
          <FaCalendarAlt className="meta-icon" />
          <span>{item.date || "Unknown Date"}</span>
        </div>

        {/* Card Footer Actions */}
        <div className="card-actions-row">
          <button
            onClick={onSelectPreview}
            className="card-btn-inspect"
          >
            <FaEye />
            <span>Inspect</span>
          </button>

          <a
            href={item.prediction}
            download={`mim_unet_mask_${item.id.slice(0, 8)}.png`}
            target="_blank"
            rel="noreferrer"
            className="card-btn-download"
            title="Download Mask"
            onClick={(e) => e.stopPropagation()}
          >
            <FaDownload />
          </a>

          <button
            onClick={handleDelete}
            disabled={deleting}
            className="card-btn-delete"
            title="Delete Record"
          >
            <FaTrash />
          </button>
        </div>
      </div>
    </div>
  );
}
