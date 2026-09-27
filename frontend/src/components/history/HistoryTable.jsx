import HistoryRow from "./HistoryRow";

export default function HistoryTable({ items, refreshHistory, onSelectPreview }) {
  return (
    <div className="history-table-container">
      <table className="history-table">
        <thead>
          <tr>
            <th className="th-preview">Preview</th>
            <th className="th-date">Date</th>
            <th className="th-coverage">Coverage</th>
            <th className="th-time">Time</th>
            <th className="th-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <HistoryRow
              key={item.id}
              id={item.id}
              original={item.original}
              prediction={item.prediction}
              date={item.date}
              time={item.time}
              coverage={item.coverage}
              refreshHistory={refreshHistory}
              onSelectPreview={() => onSelectPreview(item)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}