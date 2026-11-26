
import Sidebar from "../components/Sidebar.jsx";
import Navbar from "../components/Navbar.jsx";

export default function DashboardLayout({
  activePage,
  onNavigate,
  search,
  onSearch,
  onLogout,
  children,
}) {
  return (
    <div className="min-h-screen bg-[#101410] text-white flex">
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <div className="flex-1 min-w-0">
        <Navbar
          activePage={activePage}
          search={search}
          onSearch={onSearch}
        />

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
