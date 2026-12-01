import {
  Search,
  Scan,
  TrendingUp,
  LayoutDashboard,
  Sparkles,
  Grid,
  BarChart3,
  CreditCard,
  PlusCircle,
  Bookmark,
  Bell,
  Home,
  LogOut,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export type AppTab =
  | "dashboard"
  | "scanner"
  | "foryou"
  | "browse"
  | "analysis"
  | "revenue"
  | "pricing"
  | "account";

interface AppSidebarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  onOpenSell: () => void;
  onOpenWatchlist: () => void;
  onOpenMessages: () => void;
  watchlistCount: number;
  unreadMessagesCount: number;
  userEmail?: string;
}

export default function AppSidebar({
  activeTab,
  setActiveTab,
  onOpenSell,
  onOpenWatchlist,
  onOpenMessages,
  watchlistCount,
  unreadMessagesCount,
  userEmail = "levi@findr.app",
}: AppSidebarProps) {
  const navigate = useNavigate();

  const navItems = [
    { id: "dashboard" as AppTab, label: "Dashboard", icon: LayoutDashboard },
    { id: "scanner" as AppTab, label: "Scanner", icon: Scan },
    { id: "foryou" as AppTab, label: "For You", icon: Sparkles },
    { id: "browse" as AppTab, label: "Browse", icon: Grid },
    { id: "analysis" as AppTab, label: "Resale Analysis", icon: BarChart3 },
    { id: "revenue" as AppTab, label: "Revenue", icon: TrendingUp },
    { id: "pricing" as AppTab, label: "Pricing & Plans", icon: CreditCard },
  ];

  return (
    <aside className="hidden lg:flex w-64 border-r border-white/10 bg-[#0c0d11] flex-col justify-between p-5 shrink-0 sticky top-0 h-svh z-30 overflow-y-auto">
      <div className="space-y-6">
        {/* Logo & Back to Landing */}
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab("dashboard")}
            className="flex items-center gap-3 cursor-pointer group text-left"
          >
            <div className="flex size-9 items-center justify-center rounded-xl bg-[#4f7dff] text-white shadow-md shadow-[#4f7dff]/30 group-hover:scale-105 transition-transform">
              <Search strokeWidth={2.5} className="size-5" />
            </div>
            <div>
              <span className="text-lg font-bold text-white tracking-tight">FINDR</span>
              <span className="block text-[10px] font-bold text-[#4f7dff] uppercase tracking-wider">
                eBay Resale Suite
              </span>
            </div>
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            title="Return to home landing page"
            className="p-2 text-[#9aa1ae] hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
          >
            <Home className="size-4" />
          </button>
        </div>

        {/* Action: Sell an Item Button */}
        <button
          type="button"
          onClick={onOpenSell}
          className="w-full h-11 px-4 rounded-xl bg-gradient-to-r from-[#4f7dff] via-[#6d93ff] to-[#3d63f0] hover:brightness-110 text-white font-bold text-sm shadow-md shadow-[#4f7dff]/25 flex items-center justify-center gap-2.5 transition-all cursor-pointer"
        >
          <PlusCircle className="size-4" />
          <span>Sell an item</span>
        </button>

        {/* Primary Navigation Links */}
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-[#5d6470] mb-2">
            Main Navigation
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full h-10 px-3 rounded-xl font-medium text-xs sm:text-sm flex items-center justify-between transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#111a33] text-[#4f7dff] border border-[#4f7dff]/30 font-semibold"
                      : "text-[#9aa1ae] hover:text-white hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`size-4 ${isActive ? "text-[#4f7dff]" : "text-[#9aa1ae]"}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.id === "scanner" && (
                    <span className="text-[10px] font-bold text-[#10b981] bg-[#10b981]/15 px-1.5 py-0.5 rounded">
                      LIVE
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quick Tools & Shortcuts */}
        <div className="space-y-1 pt-2 border-t border-white/10">
          <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-[#5d6470] mb-2">
            Tools & Activity
          </p>

          {/* Watchlist Button */}
          <button
            type="button"
            onClick={onOpenWatchlist}
            className="w-full h-10 px-3 rounded-xl font-medium text-xs sm:text-sm text-[#9aa1ae] hover:text-white hover:bg-white/5 flex items-center justify-between transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Bookmark className="size-4 text-[#9aa1ae]" />
              <span>Watchlist</span>
            </div>
            {watchlistCount > 0 && (
              <span className="text-[11px] font-bold text-white bg-[#13151b] border border-white/10 px-2 py-0.5 rounded-full">
                {watchlistCount}
              </span>
            )}
          </button>

          {/* Messages / Alerts Button */}
          <button
            type="button"
            onClick={onOpenMessages}
            className="w-full h-10 px-3 rounded-xl font-medium text-xs sm:text-sm text-[#9aa1ae] hover:text-white hover:bg-white/5 flex items-center justify-between transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Bell className="size-4 text-[#9aa1ae]" />
              <span>Alerts & Messages</span>
            </div>
            {unreadMessagesCount > 0 && (
              <span className="text-[10px] font-bold text-[#4f7dff] bg-[#111a33] border border-[#4f7dff]/30 px-1.5 py-0.5 rounded-full">
                {unreadMessagesCount} new
              </span>
            )}
          </button>
        </div>

        {/* Upgrade Banner */}
        <div className="rounded-xl bg-gradient-to-b from-[#111a33] to-[#13151b] border border-[#4f7dff]/30 p-3.5 text-left space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#4f7dff] flex items-center gap-1">
              <Zap className="size-3 text-amber-400 fill-amber-400" /> PRO FLIPPER
            </span>
            <span className="text-[10px] font-bold text-[#10b981]">$29.99/mo</span>
          </div>
          <p className="text-[11px] text-[#9aa1ae] leading-relaxed">
            Unlimited live eBay comp scans & real-time auto-alerts enabled.
          </p>
          <button
            type="button"
            onClick={() => setActiveTab("pricing")}
            className="w-full py-1 text-center text-xs font-bold text-[#4f7dff] hover:underline cursor-pointer"
          >
            Manage subscription →
          </button>
        </div>
      </div>

      {/* User Footer Account Button */}
      <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setActiveTab("account")}
          className={`flex items-center gap-3 truncate text-left cursor-pointer p-1 rounded-lg hover:bg-white/5 transition-colors flex-1 ${
            activeTab === "account" ? "bg-white/5" : ""
          }`}
        >
          <div className="size-8 rounded-full bg-[#111a33] border border-[#4f7dff]/40 flex items-center justify-center text-[#4f7dff] font-bold text-xs shrink-0">
            LM
          </div>
          <div className="truncate">
            <p className="text-xs font-bold text-white truncate">Levi Miller</p>
            <p className="text-[10px] text-[#9aa1ae] truncate">{userEmail}</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate("/")}
          title="Sign out"
          className="p-2 text-[#9aa1ae] hover:text-red-400 rounded-lg hover:bg-white/5 transition-colors cursor-pointer shrink-0 ml-1"
        >
          <LogOut className="size-4" />
        </button>
      </div>
    </aside>
  );
}