import { Search, Scan, TrendingUp, LayoutDashboard, Sparkles, CreditCard, User, Home, PlusCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { AppTab } from "./AppSidebar";

interface AppMobileNavProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  onOpenSell: () => void;
}

export default function AppMobileNav({
  activeTab,
  setActiveTab,
  onOpenSell,
}: AppMobileNavProps) {
  const navigate = useNavigate();

  const mobileTabs = [
    { id: "dashboard" as AppTab, label: "Home", icon: LayoutDashboard },
    { id: "scanner" as AppTab, label: "Scanner", icon: Scan },
    { id: "foryou" as AppTab, label: "For You", icon: Sparkles },
    { id: "revenue" as AppTab, label: "Revenue", icon: TrendingUp },
    { id: "pricing" as AppTab, label: "Plans", icon: CreditCard },
    { id: "account" as AppTab, label: "Account", icon: User },
  ];

  return (
    <>
      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#0c0d11]/95 backdrop-blur-md border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTab("dashboard")}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="flex size-8 items-center justify-center rounded-lg bg-[#4f7dff] text-white shadow-md shadow-[#4f7dff]/30">
              <Search strokeWidth={2.5} className="size-4" />
            </div>
            <span className="text-base font-bold text-white tracking-tight">FINDR</span>
          </button>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSell}
            className="h-8 px-3 rounded-lg bg-[#4f7dff] text-white font-bold text-xs flex items-center gap-1 shadow-sm cursor-pointer"
          >
            <PlusCircle className="size-3.5" />
            <span>Sell</span>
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
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 h-16 bg-[#0c0d11]/95 backdrop-blur-md border-t border-white/10 flex items-center justify-around px-1 z-50">
        {mobileTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 mx-0.5 py-1 flex flex-col items-center justify-center gap-1 rounded-xl transition-all cursor-pointer ${
                isActive
                  ? "text-[#4f7dff] font-bold bg-[#111a33]/90 border border-[#4f7dff]/40 shadow-sm"
                  : "text-[#9aa1ae] hover:text-white"
              }`}
            >
              <Icon className="size-4 sm:size-5" />
              <span className="text-[10px] leading-none">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}