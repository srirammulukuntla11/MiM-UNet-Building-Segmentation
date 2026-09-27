import { useState } from "react";
import { FaDownload, FaTrash, FaEye } from "react-icons/fa";
import api from "../../services/api";

export default function HistoryRow({
  id,
  original,
  prediction,
  date,
  time,
  coverage,
  refreshHistory,
  onSelectPreview,
}) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (e) => {
    e.stopPropagation();
    const confirmed = window.confirm("Are you sure you want to delete this prediction?");
    if (!confirmed) return;

    setDeleting(true);
    try {
      await api.delete(`/history/${id}`);
      refreshHistory();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete the prediction record.");
      setDeleting(false);
    }
  };

  return (
    <tr className={`history-row ${deleting ? "deleting" : ""}`}>
      {/* Preview Column: Compact, clean thumbnail pair */}
      <td className="td-preview">
        <div
          className="row-preview-pair"
          onClick={onSelectPreview}
          title="Click to inspect result"
        >
          <img src={original} alt="Original" className="row-thumb" loading="lazy" />
          <img src={prediction} alt="Mask" className="row-thumb mask" loading="lazy" />
        </div>
      </td>

      {/* Date Column */}
      <td className="td-date">
        <span className="row-date-text">{date || "—"}</span>
      </td>

      {/* Coverage Column */}
      <td className="td-coverage">
        <span className="row-coverage-text">{coverage || "0.0%"}</span>
      </td>

      {/* Time Column */}
      <td className="td-time">
        <span className="row-time-text">{time || "0.00 s"}</span>
      </td>

      {/* Actions Column */}
      <td className="td-actions">
        <div className="row-actions-group">
          <button
            onClick={onSelectPreview}
            className="row-btn view"
            title="Inspect Result"
            aria-label="Inspect Result"
          >
            <FaEye />
          </button>

          <a
            href={prediction}
            download={`mim_unet_mask_${id.slice(0, 8)}.png`}
            target="_blank"
            rel="noreferrer"
            className="row-btn download"
            title="Download Mask"
            aria-label="Download Mask"
            onClick={(e) => e.stopPropagation()}
          >
            <FaDownload />
          </a>

          <button
            onClick={handleDelete}
            disabled={deleting}
            className="row-btn delete"
            title="Delete Record"
            aria-label="Delete Record"
          >
            <FaTrash />
          </button>
        </div>
      </td>
    </tr>
  );
}