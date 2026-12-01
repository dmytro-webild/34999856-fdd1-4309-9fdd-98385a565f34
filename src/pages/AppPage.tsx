import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Scan,
  TrendingUp,
  Upload,
  Camera,
  AlertTriangle,
  ArrowRight,
  PlusCircle,
  Clock,
  DollarSign,
  Award,
  BarChart3,
  LogOut,
  Home,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// Flaw deductions data
const FLAW_ITEMS = [
  { name: "Unnatural hole", penalty: "-15%", note: "Inspect fabric seams, knees, and underarms" },
  { name: "Set-in stain", penalty: "-15%", note: "Check collars, cuffs, and front panels under bright light" },
  { name: "Cracked screen", penalty: "-35%", note: "Test digitizer touch responsiveness across all corners" },
];

const RECENT_SCANS = [
  { name: "Nike Dunk Low Panda", price: "$118", profit: "+$56.40", time: "10 mins ago", image: "photo://Nike Dunk Low Panda sneakers product shot" },
  { name: "Carhartt Detroit Jacket", price: "$95", profit: "+$42.10", time: "1 hour ago", image: "photo://Carhartt Detroit workwear jacket product shot" },
  { name: "Vintage Levi's 501s", price: "$68", profit: "+$38.50", time: "Yesterday", image: "photo://vintage Levis 501s denim jeans product shot" },
  { name: "Nintendo Switch OLED", price: "$245", profit: "+$75.00", time: "2 days ago", image: "photo://Nintendo Switch OLED gaming console product shot" },
];

const TIME_RANGES = ["1M", "3M", "6M", "1Y", "All"];

export default function AppPage() {
  const [activeTab, setActiveTab] = useState<"scanner" | "revenue">("scanner");
  const navigate = useNavigate();

  // Scanner state
  const [isScanning, setIsScanning] = useState(false);
  const [showResult, setShowResult] = useState(true);

  // Revenue state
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

  const handleScan = () => {
    setIsScanning(true);
    setShowResult(false);
    setTimeout(() => {
      setIsScanning(false);
      setShowResult(true);
    }, 2000);
  };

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

  return (
    <div className="min-h-svh bg-[#060709] text-foreground flex flex-col md:flex-row">
      {/* Mobile Top Navigation Header */}
      <header className="md:hidden sticky top-0 z-40 bg-[#0c0d11]/95 backdrop-blur-md border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-[#4f7dff] text-white shadow-md shadow-[#4f7dff]/30">
            <Search strokeWidth={2.5} className="size-4" />
          </div>
          <span className="text-base font-bold text-white tracking-tight">FINDR</span>
        </div>

        {/* Quick Tab Selector for Mobile Header */}
        <div className="flex items-center gap-1 bg-[#13151b] p-1 rounded-lg border border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab("scanner")}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "scanner"
                ? "bg-[#4f7dff] text-white shadow-md"
                : "text-[#9aa1ae] hover:text-white"
            }`}
          >
            Scanner
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("revenue")}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "revenue"
                ? "bg-[#4f7dff] text-white shadow-md"
                : "text-[#9aa1ae] hover:text-white"
            }`}
          >
            Revenue
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate("/")}
          title="Return to home"
          className="p-1.5 text-[#9aa1ae] hover:text-white rounded-lg hover:bg-white/5 transition-colors"
        >
          <Home className="size-4" />
        </button>
      </header>

      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex w-64 border-r border-white/10 bg-[#0c0d11] flex-col justify-between p-6 shrink-0 sticky top-0 h-svh z-30">
        <div className="space-y-8">
          {/* Logo & Back Link */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-[#4f7dff] text-white shadow-md shadow-[#4f7dff]/30">
                <Search strokeWidth={2.5} className="size-5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">FINDR</span>
            </div>
            <button
              type="button"
              onClick={() => navigate("/")}
              title="Return to home"
              className="p-2 text-[#9aa1ae] hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            >
              <Home className="size-4" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            <button
              type="button"
              onClick={() => setActiveTab("scanner")}
              className={`w-full h-11 px-4 rounded-xl font-medium text-sm flex items-center gap-3 transition-colors cursor-pointer ${
                activeTab === "scanner"
                  ? "bg-[#111a33] text-[#4f7dff] border border-[#4f7dff]/30 font-semibold"
                  : "text-[#9aa1ae] hover:text-white hover:bg-white/5"
              }`}
            >
              <Scan className="size-4" />
              <span>Scanner</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("revenue")}
              className={`w-full h-11 px-4 rounded-xl font-medium text-sm flex items-center gap-3 transition-colors cursor-pointer ${
                activeTab === "revenue"
                  ? "bg-[#111a33] text-[#4f7dff] border border-[#4f7dff]/30 font-semibold"
                  : "text-[#9aa1ae] hover:text-white hover:bg-white/5"
              }`}
            >
              <TrendingUp className="size-4" />
              <span>Revenue & Profits</span>
            </button>
          </nav>

          {/* Benefit Badge */}
          <div className="rounded-xl bg-[#13151b] border border-white/5 p-4 text-left space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#10b981] bg-[#10b981]/15 px-2 py-0.5 rounded">
              PRO TIP
            </span>
            <p className="text-xs text-[#9aa1ae] leading-relaxed">
              Know your profit before you pay. Always check flaw deductions prior to making offers.
            </p>
          </div>
        </div>

        {/* User Footer */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <div className="text-left truncate">
            <p className="text-xs font-semibold text-white truncate">Pro Reseller</p>
            <p className="text-[11px] text-[#9aa1ae] truncate">reseller@findr.app</p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/")}
            title="Log out"
            className="p-2 text-[#9aa1ae] hover:text-destructive rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-8 pb-24 md:pb-8 max-w-6xl mx-auto w-full">
        {activeTab === "scanner" ? (
          /* SCANNER VIEW */
          <div className="space-y-8 text-left">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white">Item Scanner</h1>
                <p className="text-sm text-[#9aa1ae] mt-1">
                  Point camera or upload a photo to compare completed sales & calculate net profit.
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20 text-xs font-semibold px-3 py-1 rounded-full">
                <CheckCircle2 className="size-3.5" />
                Live Comp Engine
              </span>
            </div>

            {/* Camera Frame Container */}
            <div className="relative rounded-2xl bg-[#0c0d11] border border-white/10 p-6 sm:p-10 shadow-2xl overflow-hidden flex flex-col items-center text-center">
              {/* Corner Brackets */}
              <div className="relative w-full max-w-lg aspect-video sm:aspect-[16/10] rounded-xl bg-[#13151b] border border-white/10 flex flex-col items-center justify-center overflow-hidden group">
                {/* Glowing Blue Corner Brackets */}
                <div className="absolute top-4 left-4 size-6 border-t-2 border-l-2 border-[#4f7dff]" />
                <div className="absolute top-4 right-4 size-6 border-t-2 border-r-2 border-[#4f7dff]" />
                <div className="absolute bottom-4 left-4 size-b-2 border-b-2 border-l-2 border-[#4f7dff]" />
                <div className="absolute bottom-4 right-4 size-b-2 border-b-2 border-r-2 border-[#4f7dff]" />

                {/* Sweeping Laser Scan Line */}
                {isScanning && (
                  <motion.div
                    initial={{ top: "0%" }}
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#4f7dff] to-transparent shadow-[0_0_15px_#4f7dff] z-20"
                  />
                )}

                {/* Center Camera Icon or Image */}
                {isScanning ? (
                  <div className="flex flex-col items-center space-y-3 z-10">
                    <div className="size-12 rounded-full bg-[#111a33] text-[#4f7dff] flex items-center justify-center animate-pulse">
                      <Camera className="size-6" />
                    </div>
                    <p className="text-sm font-semibold text-white animate-pulse">
                      Analyzing listing & matching eBay sales...
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center space-y-3 p-6 z-10">
                    <img
                      src="photo://Nike Dunk Low Panda sneakers product shot"
                      alt="Nike Dunk Low Panda preview"
                      className="size-32 object-cover rounded-xl border border-white/10 shadow-md opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                    <p className="text-xs text-[#9aa1ae]">Frame item within brackets</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={handleScan}
                  disabled={isScanning}
                  className="btn-primary h-12 px-6 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-lg shadow-[#4f7dff]/25 cursor-pointer disabled:opacity-50"
                >
                  <Camera className="size-4" />
                  <span>Scan an item</span>
                </button>
                <button
                  type="button"
                  onClick={handleScan}
                  disabled={isScanning}
                  className="btn-secondary h-12 px-6 rounded-xl font-medium text-sm flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Upload className="size-4" />
                  <span>Upload a photo</span>
                </button>
              </div>
            </div>

            {/* Scan Result Card */}
            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="rounded-2xl bg-[#0c0d11] border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6"
                >
                  {/* Top Header */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                    <div className="flex items-center gap-4">
                      <img
                        src="photo://Nike Dunk Low Panda sneakers product shot"
                        alt="Nike Dunk Low Panda"
                        className="size-16 object-cover rounded-xl border border-white/10 bg-[#13151b]"
                      />
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#4f7dff] bg-[#111a33] px-2.5 py-0.5 rounded border border-[#4f7dff]/30">
                          Match Confirmed • 99% Accuracy
                        </span>
                        <h2 className="text-xl font-bold text-white mt-1">Nike Dunk Low "Panda" (2023)</h2>
                        <p className="text-xs text-[#9aa1ae] mt-0.5">
                          Sold price range: <strong className="text-white">$110.00 - $130.00</strong> (142 recent sales)
                        </p>
                      </div>
                    </div>

                    {/* Mint Green Net Profit */}
                    <div className="bg-[#10b981]/15 border border-[#10b981]/30 p-4 rounded-xl text-left sm:text-right shrink-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#10b981]">Est. Net Profit</p>
                      <p className="text-3xl font-extrabold text-[#10b981] mt-0.5">+$56.40</p>
                      <p className="text-[10px] text-[#9aa1ae]">After 13.25% fees & shipping</p>
                    </div>
                  </div>

                  {/* Sell Speed & ROI details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#13151b] p-4 rounded-xl border border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Clock className="size-5 text-[#4f7dff]" />
                        <div>
                          <p className="text-xs text-[#9aa1ae]">Sell speed</p>
                          <p className="text-sm font-bold text-white">Sells in about 4 days</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#10b981] bg-[#10b981]/10 px-2 py-1 rounded">
                        Fast velocity
                      </span>
                    </div>

                    <div className="bg-[#13151b] p-4 rounded-xl border border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Award className="size-5 text-[#10b981]" />
                        <div>
                          <p className="text-xs text-[#9aa1ae]">ROI Margin</p>
                          <p className="text-sm font-bold text-white">+117.5% ROI</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#93b1ff] bg-[#111a33] px-2 py-1 rounded">
                        Ranked #1 Flip
                      </span>
                    </div>
                  </div>

                  {/* Flaw Value Deductions & Tips */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-white flex items-center gap-2">
                        <AlertTriangle className="size-4 text-amber-400" />
                        <span>Flaws priced in, so no surprises</span>
                      </h3>
                      <span className="text-xs text-[#9aa1ae]">Deduction rulebook</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {FLAW_ITEMS.map((flaw, idx) => (
                        <div key={idx} className="bg-[#13151b] p-3.5 rounded-xl border border-white/5 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-white">{flaw.name}</span>
                            <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                              {flaw.penalty}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#9aa1ae] leading-tight">{flaw.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Recent Scans List */}
            <div className="space-y-4 pt-4">
              <h3 className="text-lg font-bold text-white">Recent Scans</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {RECENT_SCANS.map((scan, idx) => (
                  <div
                    key={idx}
                    className="bg-[#0c0d11] border border-white/10 p-3.5 rounded-xl flex items-center gap-3 hover:border-[#4f7dff]/40 transition-colors"
                  >
                    <img
                      src={scan.image}
                      alt={scan.name}
                      className="size-12 object-cover rounded-lg bg-[#13151b] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-white truncate">{scan.name}</p>
                      <p className="text-[10px] text-[#9aa1ae]">Sells {scan.price}</p>
                      <span className="text-xs font-extrabold text-[#10b981]">{scan.profit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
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

            {/* Main Stock-App Profit Card & Line Chart */}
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

              {/* Interactive Green Line Chart SVG */}
              <div className="relative w-full h-48 sm:h-64 pt-4">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {/* Fill Under Chart */}
                  <path
                    d="M0,130 Q75,110 150,90 T300,50 T450,20 L500,10 L500,150 L0,150 Z"
                    fill="url(#chartGlow)"
                  />
                  {/* Green Line */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    d="M0,130 Q75,110 150,90 T300,50 T450,20 L500,10"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  {/* Glowing end point */}
                  <circle cx="500" cy="10" r="5" fill="#10b981" className="animate-ping" />
                  <circle cx="500" cy="10" r="4" fill="#10b981" />
                </svg>
              </div>
            </div>

            {/* 4 Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Best Flip */}
              <div className="rounded-xl bg-[#0c0d11] border border-white/10 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#9aa1ae]">Best Flip</span>
                  <Award className="size-4 text-[#10b981]" />
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white">+$78.00</p>
                <p className="text-[11px] text-[#9aa1ae] truncate">Nike Dunk Panda</p>
              </div>

              {/* Revenue */}
              <div className="rounded-xl bg-[#0c0d11] border border-white/10 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#9aa1ae]">Revenue</span>
                  <DollarSign className="size-4 text-[#4f7dff]" />
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white">$12,450</p>
                <p className="text-[11px] text-[#9aa1ae]">Gross sales total</p>
              </div>

              {/* Margin */}
              <div className="rounded-xl bg-[#0c0d11] border border-white/10 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#9aa1ae]">Margin</span>
                  <BarChart3 className="size-4 text-[#93b1ff]" />
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white">42.5%</p>
                <p className="text-[11px] text-[#9aa1ae]">Net ROI average</p>
              </div>

              {/* Flips */}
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
              {/* Form */}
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

                  {/* Live Profit Calculation Card */}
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

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 h-16 bg-[#0c0d11]/95 backdrop-blur-md border-t border-white/10 flex items-center justify-around px-2 z-50">
        <button
          type="button"
          onClick={() => setActiveTab("scanner")}
          className={`flex-1 mx-1 py-1.5 flex flex-col items-center justify-center gap-1 rounded-xl transition-all cursor-pointer ${
            activeTab === "scanner"
              ? "text-[#4f7dff] font-bold bg-[#111a33]/90 border border-[#4f7dff]/40 shadow-sm"
              : "text-[#9aa1ae] hover:text-white"
          }`}
        >
          <Scan className="size-4 sm:size-5" />
          <span className="text-[11px] leading-none">Scanner</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("revenue")}
          className={`flex-1 mx-1 py-1.5 flex flex-col items-center justify-center gap-1 rounded-xl transition-all cursor-pointer ${
            activeTab === "revenue"
              ? "text-[#4f7dff] font-bold bg-[#111a33]/90 border border-[#4f7dff]/40 shadow-sm"
              : "text-[#9aa1ae] hover:text-white"
          }`}
        >
          <TrendingUp className="size-4 sm:size-5" />
          <span className="text-[11px] leading-none">Revenue</span>
        </button>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex-1 mx-1 py-1.5 flex flex-col items-center justify-center gap-1 rounded-xl text-[#9aa1ae] hover:text-white transition-all cursor-pointer"
        >
          <Home className="size-4 sm:size-5" />
          <span className="text-[11px] leading-none">Exit</span>
        </button>
      </nav>
    </div>
  );
}