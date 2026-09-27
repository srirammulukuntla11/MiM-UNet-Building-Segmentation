import SearchBar from "../components/history/SearchBar";
import HistoryTable from "../components/history/HistoryTable";

export default function History() {
  return (
    <>
      <h1 className="analytics-title">
        📜 Prediction History
      </h1>

      <SearchBar />

      <HistoryTable />
    </>
  );
}