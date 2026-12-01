import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Camera,
  Upload,
  Search,
  Clock,
  Award,
  AlertTriangle,
  Zap,
  Lock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import type { AppTab } from "./AppSidebar";

interface ScannerViewProps {
  onNavigateTab: (tab: AppTab) => void;
}

const FLAW_ITEMS = [
  { name: "Unnatural hole", penalty: "-15%", note: "Inspect fabric seams, knees, and underarms" },
  { name: "Set-in stain", penalty: "-15%", note: "Check collars, cuffs, and front panels under bright light" },
  { name: "Cracked screen", penalty: "-35%", note: "Test digitizer touch responsiveness across all corners" },
];

const RECENT_SCANS = [
  { name: "Nike Dunk Low Panda", price: "$118", profit: "+$56.40", time: "10 mins ago", image: "photo://Nike Dunk Low Panda sneakers product shot" },
  { name: "Carhartt Detroit Jacket", price: "$165", profit: "+$41.20", time: "1 hour ago", image: "photo://Carhartt Detroit workwear jacket product shot" },
  { name: "Vintage Levi's 501s", price: "$78", profit: "+$38.50", time: "Yesterday", image: "photo://vintage Levis 501s denim jeans product shot" },
  { name: "Nintendo Switch OLED", price: "$285", profit: "+$75.00", time: "2 days ago", image: "photo://Nintendo Switch OLED gaming console product shot" },
];

export default function ScannerView({ onNavigateTab }: ScannerViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [showResult, setShowResult] = useState(true);
  const [scansUsed, setScansUsed] = useState(15);

  const handleScan = () => {
    setIsScanning(true);
    setShowResult(false);
    setTimeout(() => {
      setIsScanning(false);
      setShowResult(true);
      setScansUsed((prev) => Math.min(20, prev + 1));
    }, 1800);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery) return;
    handleScan();
  };

  return (
    <div className="space-y-8 text-left">
      {/* Header & eBay Integration Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#10b981] flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#10b981] animate-ping" />
              Direct eBay Live API
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Item & Comp Scanner
          </h1>
          <p className="text-xs sm:text-sm text-[#9aa1ae] mt-0.5">
            Scan physical items or query completed eBay sales data in real time.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#111a33] border border-[#4f7dff]/30 px-3.5 py-1.5 rounded-full text-xs text-[#93b1ff]">
          <ShieldCheck className="size-4 text-[#4f7dff]" />
          <span>Connected to eBay Sold Comps Database</span>
        </div>
      </div>

      {/* Live eBay Search Bar Input */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <div className="relative flex items-center">
          <Search className="absolute left-4 size-5 text-[#9aa1ae]" />
          <input
            type="text"
            placeholder="Search eBay completed sales (e.g. Carhartt Detroit Jacket, Nike Dunk Panda, PS5)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-13 pl-12 pr-32 rounded-2xl bg-[#0c0d11] border border-white/10 text-white placeholder-[#5d6470] text-sm focus:outline-none focus:border-[#4f7dff] shadow-lg transition-colors"
          />
          <button
            type="submit"
            className="absolute right-2 h-9 px-4 rounded-xl bg-[#4f7dff] hover:bg-[#6d93ff] text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-1.5"
          >
            <span>Search Comps</span>
          </button>
        </div>
      </form>

      {/* Premium "Limited Access" Messaging Treatment */}
      <div className="rounded-2xl bg-gradient-to-r from-[#111a33] via-[#0c0d11] to-[#13151b] border border-[#4f7dff]/40 p-5 sm:p-6 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Subtle Ambient Accent Glow */}
        <div className="absolute -top-12 -left-12 size-40 bg-[#4f7dff]/15 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 bg-amber-400/10 border border-amber-400/30 px-2.5 py-0.5 rounded flex items-center gap-1">
              <Zap className="size-3 fill-amber-400" />
              STANDARD QUOTA
            </span>
            <span className="text-xs font-mono font-bold text-white">
              Limited Access Mode ({scansUsed} / 20 Scans Today)
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white">
            Unlock Unlimited Live eBay Scans & Auto-Buy Alerts
          </h3>
          <p className="text-xs text-[#9aa1ae] leading-relaxed max-w-xl">
            You are currently using standard daily access. Pro & Elite plans offer unlimited real-time WebSocket scans, zero API latency, and flaw deduction rulebooks.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigateTab("pricing")}
          className="relative z-10 shrink-0 h-11 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-[#4f7dff] text-white font-bold text-xs sm:text-sm shadow-lg hover:brightness-110 flex items-center gap-2 cursor-pointer transition-all"
        >
          <Lock className="size-4" />
          <span>Upgrade to Unlimited ($29.99/mo)</span>
          <ArrowRight className="size-4" />
        </button>
      </div>

      {/* Camera Frame Container */}
      <div className="relative rounded-2xl bg-[#0c0d11] border border-white/10 p-6 sm:p-10 shadow-2xl overflow-hidden flex flex-col items-center text-center">
        {/* Corner Brackets Frame */}
        <div className="relative w-full max-w-lg aspect-video sm:aspect-[16/10] rounded-xl bg-[#13151b] border border-white/10 flex flex-col items-center justify-center overflow-hidden group">
          {/* Glowing Blue Corner Brackets */}
          <div className="absolute top-4 left-4 size-6 border-t-2 border-l-2 border-[#4f7dff]" />
          <div className="absolute top-4 right-4 size-6 border-t-2 border-r-2 border-[#4f7dff]" />
          <div className="absolute bottom-4 left-4 size-6 border-b-2 border-l-2 border-[#4f7dff]" />
          <div className="absolute bottom-4 right-4 size-6 border-b-2 border-r-2 border-[#4f7dff]" />

          {/* Laser Scan Line */}
          {isScanning && (
            <motion.div
              initial={{ top: "0%" }}
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#4f7dff] to-transparent shadow-[0_0_15px_#4f7dff] z-20"
            />
          )}

          {/* Center Image or Animation */}
          {isScanning ? (
            <div className="flex flex-col items-center space-y-3 z-10">
              <div className="size-12 rounded-full bg-[#111a33] text-[#4f7dff] flex items-center justify-center animate-pulse">
                <Camera className="size-6" />
              </div>
              <p className="text-sm font-semibold text-white animate-pulse">
                Connecting to eBay live comp engine...
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-3 p-6 z-10">
              <img
                src="photo://Nike Dunk Low Panda sneakers product shot"
                alt="Nike Dunk Low Panda preview"
                className="size-32 object-cover rounded-xl border border-white/10 shadow-md opacity-85 group-hover:opacity-100 transition-opacity"
              />
              <p className="text-xs text-[#9aa1ae]">Point camera or select photo to analyze</p>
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
                    Matched to eBay Listing • 99% Confidence
                  </span>
                  <h2 className="text-xl font-bold text-white mt-1">
                    Nike Dunk Low "Panda" (2023)
                  </h2>
                  <p className="text-xs text-[#9aa1ae] mt-0.5">
                    Completed sold price range: <strong className="text-white">$110.00 - $130.00</strong> (142 recent sales)
                  </p>
                </div>
              </div>

              {/* Mint Green Net Profit */}
              <div className="bg-[#10b981]/15 border border-[#10b981]/30 p-4 rounded-xl text-left sm:text-right shrink-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#10b981]">Est. Net Profit</p>
                <p className="text-3xl font-extrabold text-[#10b981] mt-0.5">+$56.40</p>
                <p className="text-[10px] text-[#9aa1ae]">After 13.25% eBay fees & $10 shipping</p>
              </div>
            </div>

            {/* Velocity & ROI metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#13151b] p-4 rounded-xl border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="size-5 text-[#4f7dff]" />
                  <div>
                    <p className="text-xs text-[#9aa1ae]">Sell speed</p>
                    <p className="text-sm font-bold text-white">Sells in about 4 days</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#10b981] bg-[#10b981]/10 px-2.5 py-1 rounded">
                  High Demand
                </span>
              </div>

              <div className="bg-[#13151b] p-4 rounded-xl border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Award className="size-5 text-[#10b981]" />
                  <div>
                    <p className="text-xs text-[#9aa1ae]">ROI Margin</p>
                    <p className="text-sm font-bold text-white">+117.5% Net ROI</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#93b1ff] bg-[#111a33] px-2 py-1 rounded">
                  Top #1 Pick
                </span>
              </div>
            </div>

            {/* Flaws priced in */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <AlertTriangle className="size-4 text-amber-400" />
                  <span>Flaws priced in, so no surprises</span>
                </h3>
                <span className="text-xs text-[#9aa1ae]">FINDR Flaw Algorithm</span>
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

      {/* Recent Scans Section */}
      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold text-white">Recent Completed Scans</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RECENT_SCANS.map((scan, idx) => (
            <div
              key={idx}
              className="bg-[#0c0d11] border border-white/10 p-3.5 rounded-xl flex items-center gap-3 hover:border-[#4f7dff]/40 transition-colors"
            >
              <img
                src={scan.image}
                alt={scan.name}
                className="size-12 object-cover rounded-lg bg-[#13151b] shrink-0 border border-white/5"
              />
              <div className="min-w-0 flex-1 text-left">
                <p className="text-xs font-bold text-white truncate">{scan.name}</p>
                <p className="text-[10px] text-[#9aa1ae]">Sold {scan.price}</p>
                <span className="text-xs font-extrabold text-[#10b981]">{scan.profit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}