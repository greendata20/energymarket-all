import { useState } from "react";
import {
  LayoutDashboard,
  Zap,
  Sun,
  Leaf,
  FileText,
  Newspaper,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { SidebarItem } from "./SidebarItem";
import { cn } from "../../lib/utils";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Command Center" },
  { to: "/power", icon: Zap, label: "Power & Tariff" },
  { to: "/solar", icon: Sun, label: "Solar & ESS" },
  { to: "/carbon", icon: Leaf, label: "Carbon & ESG" },
  { to: "/ppa", icon: FileText, label: "PPA & Procurement" },
  { to: "/news", icon: Newspaper, label: "News & Intelligence" },
  { to: "/sales", icon: TrendingUp, label: "Sales Intelligence" },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "h-screen bg-surface-800 border-r border-surface-500 flex flex-col transition-all duration-200 shrink-0",
        collapsed ? "w-14" : "w-56"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-surface-500">
        <div className="w-7 h-7 rounded-lg bg-green-500 flex items-center justify-center shrink-0">
          <span className="text-xs font-bold text-black">G</span>
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-100 truncate">GreenOS</p>
            <p className="text-[10px] text-gray-500 truncate">Intelligence Board</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {navItems.map((item) => (
          <SidebarItem
            key={item.to}
            to={item.to}
            icon={item.icon}
            label={item.label}
            collapsed={collapsed}
          />
        ))}
      </nav>

      {/* Collapse toggle */}
      <div className="p-2 border-t border-surface-500">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-surface-600 transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
}
