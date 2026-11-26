
import { Search, Bell } from "lucide-react";

export default function Navbar({ title, search, onSearch }) {
  return (
    <header className="navbar">
      <div>
        <p className="breadcrumb">Workspace / StockMate</p>
        <h2>{title}</h2>
      </div>

      <div className="navbar-actions">
        <label className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(event) => onSearch(event.target.value)}
          />
        </label>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>
      </div>
    </header>
  );
}
