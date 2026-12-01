import { useState } from "react";
import AppSidebar, { type AppTab } from "@/components/app/AppSidebar";
import AppMobileNav from "@/components/app/AppMobileNav";
import DashboardView from "@/components/app/DashboardView";
import ScannerView from "@/components/app/ScannerView";
import ForYouView from "@/components/app/ForYouView";
import BrowseView from "@/components/app/BrowseView";
import ResaleAnalysisView from "@/components/app/ResaleAnalysisView";
import PricingView from "@/components/app/PricingView";
import AccountView from "@/components/app/AccountView";
import SellModal from "@/components/app/SellModal";
import WatchlistModal, { type WatchlistItem } from "@/components/app/WatchlistModal";
import MessagesModal from "@/components/app/MessagesModal";
import {
  TrendingUp,
  Award,
  DollarSign,
  BarChart3,
  PlusCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const TIME_RANGES = ["1M", "3M", "6M", "1Y", "All"];

export default function AppPage() {
  const [activeTab, setActiveTab] = useState<AppTab>("dashboard");

  // Modals state
  const [isSellOpen, setIsSellOpen] = useState(false);
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);
  const [isMessagesOpen, setIsMessagesOpen] = useState(false);

  // Watchlist items state
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([
    {
      id: 101,
      title: 'Nike Dunk Low "Panda" (Size 10.5)',
      buyPrice: 48,
      sellPrice: 118,
      profit: 56.4,
      image: "photo://Nike Dunk Low Panda sneakers product shot",
    },
    {
      id: 102,
      title: "Carhartt Detroit Workwear Jacket (Large)",
      buyPrice: 95,
      sellPrice: 165,
      profit: 41.2,
      image: "photo://Carhartt Detroit workwear jacket product shot",
    },
  ]);

  // Revenue view state
  const [timeRange, setTimeRange] = useState("3M");
  const [logForm, setLogForm] = useState({
    name: "",
    buyPrice: "",
    sellPrice: "",
    shipping: "10.00",
  });
  const [salesList, setSalesList] = useState([
    { id: 1, name: "Nike Dunk Low Panda", buy: 48, sell: 118, profit: 56.4, date: "Today" },
    { id: 2, name: "AirPods Pro Gen 2", buy: 65, sell: 140, profit: 52.0, date: "Yesterday" },
    { id: 3, name: "Canon AE-1 Camera", buy: 45, sell: 130, profit: 68.0, date: "3 days ago" },
  ]);

  // Live profit calculation for "Log a sale"
  const buyNum = parseFloat(logForm.buyPrice) || 0;
  const sellNum = parseFloat(logForm.sellPrice) || 0;
  const shipNum = parseFloat(logForm.shipping) || 0;
  const feeNum = sellNum * 0.1325; // 13.25% fee
  const liveProfit = sellNum > 0 ? (sellNum - buyNum - feeNum - shipNum).toFixed(2) : "0.00";

  const handleAddSale = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logForm.name || !logForm.sellPrice) return;
    const profit = parseFloat(liveProfit);
    setSalesList([
      {
        id: Date.now(),
        name: logForm.name,
        buy: buyNum,
        sell: sellNum,
        profit,
        date: "Just now",
      },
      ...salesList,
    ]);
    setLogForm({ name: "", buyPrice: "", sellPrice: "", shipping: "10.00" });
  };

  const handleAddToWatchlist = (item: WatchlistItem) => {
    if (!watchlist.some((w) => w.id === item.id)) {
      setWatchlist([...watchlist, item]);
    }
  };

  const handleRemoveFromWatchlist = (id: number) => {
    setWatchlist(watchlist.filter((w) => w.id !== id));
  };

  return (
    <div className="min-h-svh bg-[#060709] text-foreground flex flex-col lg:flex-row relative selection:bg-[#4f7dff]/30 selection:text-white">
      {/* Background Subtle Gradient Glows */}
      <div className="fixed top-0 left-0 size-96 bg-[#4f7dff]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-0 size-96 bg-[#10b981]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Desktop Sidebar */}
      <AppSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSell={() => setIsSellOpen(true)}
        onOpenWatchlist={() => setIsWatchlistOpen(true)}
        onOpenMessages={() => setIsMessagesOpen(true)}
        watchlistCount={watchlist.length}
        unreadMessagesCount={2}
      />

      {/* Mobile Header & Bottom Navigation */}
      <AppMobileNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSell={() => setIsSellOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 min-w-0 p-4 sm:p-8 pb-24 lg:pb-8 max-w-6xl mx-auto w-full relative z-10">
        {activeTab === "dashboard" && (
          <DashboardView
            onNavigateTab={setActiveTab}
            onOpenSell={() => setIsSellOpen(true)}
          />
        )}

        {activeTab === "scanner" && (
          <ScannerView onNavigateTab={setActiveTab} />
        )}

        {activeTab === "foryou" && (
          <ForYouView onAddToWatchlist={handleAddToWatchlist} />
        )}

        {activeTab === "browse" && <BrowseView />}

        {activeTab === "analysis" && <ResaleAnalysisView />}

        {activeTab === "pricing" && (
          <PricingView onSelectPlan={() => setActiveTab("dashboard")} />
        )}

        {activeTab === "account" && (
          <AccountView onNavigateTab={setActiveTab} />
        )}

        {activeTab === "revenue" && (
          /* REVENUE VIEW */
          <div className="space-y-8 text-left">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white">Revenue & Portfolio</h1>
                <p className="text-sm text-[#9aa1ae] mt-1">
                  Track net profits, watch your portfolio grow, and log new sales live.
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20 text-xs font-semibold px-3 py-1 rounded-full">
                <CheckCircle2 className="size-3.5" />
                Live Portfolio Sync
              </span>
            </div>

            {/* Stock-App Profit Card & Line Chart */}
            <div className="rounded-2xl bg-[#0c0d11] border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6">
              {/* Total Profit & Range Selectors */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9aa1ae]">Total Portfolio Net Profit</p>
                  <div className="flex items-baseline gap-3 mt-1">
                    <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">$4,850.00</h2>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#10b981] bg-[#10b981]/15 px-2.5 py-1 rounded-full border border-[#10b981]/30">
                      <TrendingUp className="size-3.5" />
                      +24.8% this month
                    </span>
                  </div>
                </div>

                {/* Range Selector Buttons */}
                <div className="flex items-center gap-1.5 bg-[#13151b] p-1.5 rounded-xl border border-white/10">
                  {TIME_RANGES.map((range) => (
                    <button
                      key={range}
                      type="button"
                      onClick={() => setTimeRange(range)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        timeRange === range
                          ? "bg-[#10b981] text-[#060709] shadow-md"
                          : "text-[#9aa1ae] hover:text-white"
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              {/* Green Line Chart SVG */}
              <div className="relative w-full h-48 sm:h-64 pt-4">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,130 Q75,110 150,90 T300,50 T450,20 L500,10 L500,150 L0,150 Z"
                    fill="url(#chartGlow)"
                  />
                  <path
                    d="M0,130 Q75,110 150,90 T300,50 T450,20 L500,10"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle cx="500" cy="10" r="5" fill="#10b981" className="animate-ping" />
                  <circle cx="500" cy="10" r="4" fill="#10b981" />
                </svg>
              </div>
            </div>

            {/* 4 Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl bg-[#0c0d11] border border-white/10 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#9aa1ae]">Best Flip</span>
                  <Award className="size-4 text-[#10b981]" />
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white">+$78.00</p>
                <p className="text-[11px] text-[#9aa1ae] truncate">Nike Dunk Panda</p>
              </div>

              <div className="rounded-xl bg-[#0c0d11] border border-white/10 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#9aa1ae]">Revenue</span>
                  <DollarSign className="size-4 text-[#4f7dff]" />
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white">$12,450</p>
                <p className="text-[11px] text-[#9aa1ae]">Gross sales total</p>
              </div>

              <div className="rounded-xl bg-[#0c0d11] border border-white/10 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#9aa1ae]">Margin</span>
                  <BarChart3 className="size-4 text-[#93b1ff]" />
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white">42.5%</p>
                <p className="text-[11px] text-[#9aa1ae]">Net ROI average</p>
              </div>

              <div className="rounded-xl bg-[#0c0d11] border border-white/10 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#9aa1ae]">Total Flips</span>
                  <TrendingUp className="size-4 text-[#10b981]" />
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white">38 items</p>
                <p className="text-[11px] text-[#9aa1ae]">Completed deals</p>
              </div>
            </div>

            {/* "Log a Sale" Form Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 rounded-2xl bg-[#0c0d11] border border-white/10 p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <PlusCircle className="size-5 text-[#4f7dff]" />
                      <span>Log a Sale</span>
                    </h3>
                    <p className="text-xs text-[#9aa1ae] mt-1">
                      Record a completed deal to add to your total portfolio profit.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleAddSale} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#9aa1ae] mb-1">
                      Item Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Nike Dunk Low Panda"
                      value={logForm.name}
                      onChange={(e) => setLogForm({ ...logForm, name: e.target.value })}
                      className="w-full h-11 px-4 rounded-xl bg-[#13151b] border border-white/10 text-white placeholder-[#5d6470] text-sm focus:outline-none focus:border-[#4f7dff]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#9aa1ae] mb-1">
                        Buy Price ($)
                      </label>
                      <input
                        type="number"
                        required
                        placeholder="48.00"
                        value={logForm.buyPrice}
                        onChange={(e) => setLogForm({ ...logForm, buyPrice: e.target.value })}
                        className="w-full h-11 px-4 rounded-xl bg-[#13151b] border border-white/10 text-white placeholder-[#5d6470] text-sm focus:outline-none focus:border-[#4f7dff]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#9aa1ae] mb-1">
                        Sale Price ($)
                      </label>
                      <input
                        type="number"
                        required
                        placeholder="118.00"
                        value={logForm.sellPrice}
                        onChange={(e) => setLogForm({ ...logForm, sellPrice: e.target.value })}
                        className="w-full h-11 px-4 rounded-xl bg-[#13151b] border border-white/10 text-white placeholder-[#5d6470] text-sm focus:outline-none focus:border-[#4f7dff]"
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#111a33] border border-[#4f7dff]/30 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#93b1ff] font-semibold">Live Calculated Net Profit</p>
                      <p className="text-xs text-[#9aa1ae] mt-0.5">
                        Deducted 13.25% fee (${feeNum.toFixed(2)}) + ${shipNum} ship
                      </p>
                    </div>
                    <span className="text-2xl font-extrabold text-[#10b981]">
                      +${liveProfit}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-[#4f7dff] hover:bg-[#6d93ff] text-white font-bold text-sm shadow-lg shadow-[#4f7dff]/25 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Save flip to portfolio</span>
                    <ArrowRight className="size-4" />
                  </button>
                </form>
              </div>

              {/* Logged Sales List */}
              <div className="lg:col-span-5 rounded-2xl bg-[#0c0d11] border border-white/10 p-6 sm:p-8 space-y-4">
                <h3 className="text-lg font-bold text-white">Logged Sales</h3>
                <div className="space-y-3">
                  {salesList.map((sale) => (
                    <div
                      key={sale.id}
                      className="p-3.5 rounded-xl bg-[#13151b] border border-white/5 flex items-center justify-between"
                    >
                      <div className="text-left">
                        <p className="text-xs font-bold text-white">{sale.name}</p>
                        <p className="text-[10px] text-[#9aa1ae]">
                          Bought ${sale.buy} → Sold ${sale.sell}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-extrabold text-[#10b981]">
                          +${sale.profit.toFixed(2)}
                        </span>
                        <p className="text-[10px] text-[#5d6470]">{sale.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Interactive Modals */}
      <SellModal
        isOpen={isSellOpen}
        onClose={() => setIsSellOpen(false)}
      />

      <WatchlistModal
        isOpen={isWatchlistOpen}
        onClose={() => setIsWatchlistOpen(false)}
        watchlistItems={watchlist}
        onRemoveItem={handleRemoveFromWatchlist}
      />

      <MessagesModal
        isOpen={isMessagesOpen}
        onClose={() => setIsMessagesOpen(false)}
      />
    </div>
  );
}