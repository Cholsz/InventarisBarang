
import {
  LayoutDashboard,
  Package,
  Tags,
  ArrowDownToLine,
  ArrowUpFromLine,
  FileText,
  LogOut,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Produk",
    icon: Package,
  },
  {
    name: "Kategori",
    icon: Tags,
  },
  {
    name: "Stok Masuk",
    icon: ArrowDownToLine,
  },
  {
    name: "Stok Keluar",
    icon: ArrowUpFromLine,
  },
  {
    name: "Laporan",
    icon: FileText,
  },
];

export default function Sidebar({
  activePage,
  onNavigate,
  onLogout,
}) {
  return (
    <aside className="w-64 min-h-screen bg-[#1A211B] border-r border-[#2B342C] flex flex-col p-5">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 rounded-xl bg-[#C8F169] flex items-center justify-center">
          <Package
            size={22}
            className="text-[#172015]"
          />
        </div>

        <div>
          <h1 className="text-xl font-bold text-white">
            Stock<span className="text-[#C8F169]">Mate</span>
          </h1>

          <p className="text-xs text-gray-400">
            Inventory System
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        <p className="text-xs uppercase tracking-wider text-gray-500 mb-4">
          Menu
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.name;

          return (
            <button
              key={item.name}
              onClick={() => onNavigate(item.name)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition ${
                isActive
                  ? "bg-[#C8F169] text-[#172015] font-semibold"
                  : "text-gray-400 hover:text-white hover:bg-[#252D26]"
              }`}
            >
              <Icon size={20} />

              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="border-t border-[#2B342C] pt-4 mt-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#303B31] flex items-center justify-center text-[#C8F169] font-semibold">
            A
          </div>

          <div>
            <p className="text-sm font-medium text-white">
              Admin
            </p>

            <p className="text-xs text-gray-400">
              Administrator
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition"
        >
          <LogOut size={20} />

          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
