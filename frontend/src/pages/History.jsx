import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import SearchBar from "../components/history/SearchBar";
import HistoryTable from "../components/history/HistoryTable";
import HistoryCards from "../components/history/HistoryCards";
import HistoryModal from "../components/history/HistoryModal";
import {
  FaHistory,
  FaThLarge,
  FaList,
  FaPlus,
  FaSyncAlt,
  FaExclamationCircle,
} from "react-icons/fa";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [viewMode, setViewMode] = useState("table"); // 'table' or 'grid'
  const [selectedItem, setSelectedItem] = useState(null); // for modal view

  const loadHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get("/history");
      setHistory(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error("Failed to load history:", err);
      setError("Unable to connect to the backend server. Please check that FastAPI is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // Filter and sort history
  const filteredHistory = useMemo(() => {
    let result = [...history];

    // Search query filter (matches date, coverage, time, or id)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (item) =>
          (item.date && item.date.toLowerCase().includes(q)) ||
          (item.time && item.time.toLowerCase().includes(q)) ||
          (item.coverage && item.coverage.toLowerCase().includes(q)) ||
          (item.id && item.id.toLowerCase().includes(q))
      );
    }

    // Sort order
    result.sort((a, b) => {
      if (sortOrder === "newest") {
        // Backend returns in reverse order already, but we can also compare dates or indices
        return 0;
      }
      if (sortOrder === "oldest") {
        return -1;
      }
      if (sortOrder === "coverage-desc") {
        const covA = parseFloat(a.coverage) || 0;
        const covB = parseFloat(b.coverage) || 0;
        return covB - covA;
      }
      if (sortOrder === "coverage-asc") {
        const covA = parseFloat(a.coverage) || 0;
        const covB = parseFloat(b.coverage) || 0;
        return covA - covB;
      }
      if (sortOrder === "fastest") {
        const tA = parseFloat(a.time) || 999;
        const tB = parseFloat(b.time) || 999;
        return tA - tB;
      }
      return 0;
    });

    if (sortOrder === "oldest") {
      result.reverse();
    }

    return result;
  }, [history, searchQuery, sortOrder]);

  return (
    <div className="history-page-container">
      {/* Page Header */}
      <div className="history-header">
        <div>
          <h1 className="history-title">Prediction History</h1>
          <p className="history-subtitle">
            Review previous segmentation analyses.
          </p>
        </div>

        <div className="history-header-actions">
          <button
            onClick={loadHistory}
            className="history-action-btn secondary"
            title="Refresh history"
          >
            <FaSyncAlt className={loading ? "spin" : ""} />
            <span>Refresh</span>
          </button>
          <Link to="/predict" className="history-action-btn primary">
            <FaPlus />
            <span>New Prediction</span>
          </Link>
        </div>
      </div>

      {/* Search & Control Toolbar */}
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        viewMode={viewMode}
        setViewMode={setViewMode}
        totalCount={history.length}
        filteredCount={filteredHistory.length}
      />

      {/* Error State */}
      {error && (
        <div className="history-error-card">
          <FaExclamationCircle className="error-icon" />
          <div className="error-text">
            <h4>Failed to load prediction archive</h4>
            <p>{error}</p>
          </div>
          <button onClick={loadHistory} className="history-retry-btn">
            Retry
          </button>
        </div>
      )}

      {/* Loading State */}
      {loading && !error && history.length === 0 && (
        <div className="history-loading-card">
          <div className="history-spinner"></div>
          <p>Loading historical prediction records...</p>
        </div>
      )}

      {/* Main Content Area */}
      {!loading && !error && (
        <>
          {history.length === 0 ? (
            /* True Empty State */
            <div className="history-empty-card">
              <div className="empty-icon-bubble">
                <FaHistory />
              </div>
              <h3>No predictions yet</h3>
              <p>
                Upload an aerial or satellite image to run your first MiM-UNet building footprint segmentation.
              </p>
              <Link to="/predict" className="empty-cta-btn">
                <FaPlus />
                <span>Upload First Image</span>
              </Link>
            </div>
          ) : filteredHistory.length === 0 ? (
            /* Search Filter Zero Results */
            <div className="history-empty-card search-empty">
              <h3>No matching predictions</h3>
              <p>
                No predictions match your search query &quot;<strong>{searchQuery}</strong>&quot;.
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="clear-search-btn"
              >
                Clear Search Filter
              </button>
            </div>
          ) : viewMode === "table" ? (
            <HistoryTable
              items={filteredHistory}
              refreshHistory={loadHistory}
              onSelectPreview={setSelectedItem}
            />
          ) : (
            <HistoryCards
              items={filteredHistory}
              refreshHistory={loadHistory}
              onSelectPreview={setSelectedItem}
            />
          )}
        </>
      )}

      {/* Modal Quick View */}
      {selectedItem && (
        <HistoryModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
}