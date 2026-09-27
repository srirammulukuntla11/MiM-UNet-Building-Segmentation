import { FaSearch } from "react-icons/fa";

export default function SearchBar() {
  return (
    <div className="search-container">

      <FaSearch className="search-icon" />

      <input
        type="text"
        placeholder="Search prediction history..."
      />

    </div>
  );
}