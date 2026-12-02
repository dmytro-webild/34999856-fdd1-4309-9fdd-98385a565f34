import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Tilt3DCard from "@/components/ui/Tilt3DCard";
import {
  TrendingUp,
  Award,
  Clock,
  ArrowUpRight,
  Calculator,
  Bell,
  RefreshCw,
  Plus,
  Zap,
  CheckCircle2,
  Search,
} from "lucide-react";
import type { AppTab } from "./AppSidebar";

interface DashboardViewProps {
  onNavigateTab: (tab: AppTab) => void;
  onOpenSell: () => void;
}

// Random user names for notification feed
const USER_NAMES = [
  "Sarah M.",
  "Marcus K.",
  "Alex R.",
  "Elena T.",
  "Jordan W.",
  "Tyler S.",
  "Chloe B.",
  "Devon P.",
  "Lucas H.",
  "Hannah G.",
  "Zachary N.",
  "Maya L.",
];

// Items for activity feed
const COMMUNITY_FLIPS = [
  { item: "Nike Dunk Low Panda", buy: "$48", sell: "$118", profit: "+$52.40", category: "Sneakers", img: "photo://Nike Dunk Low Panda sneakers product shot" },
  { item: "Carhartt Detroit Jacket", buy: "$95", sell: "$165", profit: "+$41.20", category: "Apparel", img: "photo://Carhartt Detroit workwear jacket product shot" },
  { item: "Nintendo Switch OLED", buy: "$180", sell: "$285", profit: "+$75.00", category: "Gaming", img: "photo://Nintendo Switch OLED gaming console product shot" },
  { item: "Vintage Levi's 501s", buy: "$25", sell: "$78", profit: "+$38.50", category: "Apparel", img: "photo://vintage Levis 501s denim jeans product shot" },
  { item: "AirPods Pro Gen 2", buy: "$65", sell: "$140", profit: "+$54.10", category: "Electronics", img: "photo://AirPods Pro wireless earbuds product shot" },
  { item: "Canon AE-1 Film Camera", buy: "$45", sell: "$130", profit: "+$68.00", category: "Cameras", img: "photo://Canon AE-1 vintage 35mm film camera product shot" },
  { item: "PSA 10 Charizard Slab", buy: "$120", sell: "$310", profit: "+$148.00", category: "Cards", img: "photo://PSA graded Pokemon Charizard trading card slab product shot" },
];

const TICKER_ITEMS = [
  { text: "Nike Dunk Panda", detail: "$48 → $118", profit: "+$56.40 Profit" },
  { text: "Carhartt Detroit", detail: "$95 → $165", profit: "+$41.20 Profit" },
  { text: "Canon AE-1 Camera", detail: "$45 → $130", profit: "+$68.00 Profit" },
  { text: "Nintendo Switch", detail: "$180 → $285", profit: "+$75.00 Profit" },
  { text: "Levi's 501 Vintage", detail: "$25 → $78", profit: "+$38.50 Profit" },
  { text: "PSA 10 Charizard", detail: "$120 → $310", profit: "+$148.00 Profit" },
];

export default function DashboardView({ onNavigateTab, onOpenSell }: DashboardViewProps) {
  // Determine greeting based on current time
  const [greeting, setGreeting] = useState("GOOD EVENING");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("GOOD MORNING");
    else if (hour < 17) setGreeting("GOOD AFTERNOON");
    else setGreeting("GOOD EVENING");
  }, []);

  // Sliders for Profit Calculator
  const [profitPerFlip, setProfitPerFlip] = useState<number>(55);
  const [flipsPerMonth, setFlipsPerMonth] = useState<number>(15);

  const monthlyNet = profitPerFlip * flipsPerMonth;
  const annualNet = monthlyNet * 12;

  // Real-time Community Activity Notifications State
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      user: "Sarah M.",
      text: "just flipped Nike Dunk Low Panda",
      profit: "+$52.40",
      time: "Just now",
      img: "photo://Nike Dunk Low Panda sneakers product shot",
      verified: true,
    },
    {
      id: 2,
      user: "Marcus K.",
      text: "snagged Carhartt Detroit Jacket",
      profit: "+$41.20",
      time: "4 mins ago",
      img: "photo://Carhartt Detroit workwear jacket product shot",
      verified: true,
    },
    {
      id: 3,
      user: "Alex R.",
      text: "sold Nintendo Switch OLED on eBay",
      profit: "+$75.00",
      time: "12 mins ago",
      img: "photo://Nintendo Switch OLED gaming console product shot",
      verified: true,
    },
    {
      id: 4,
      user: "Elena T.",
      text: "flipped Vintage Levi's 501s",
      profit: "+$38.50",
      time: "24 mins ago",
      img: "photo://vintage Levis 501s denim jeans product shot",
      verified: true,
    },
  ]);

  // Handler to simulate new incoming live notification
  const handleSimulateNotification = () => {
    const randomUser = USER_NAMES[Math.floor(Math.random() * USER_NAMES.length)];
    const randomFlip = COMMUNITY_FLIPS[Math.floor(Math.random() * COMMUNITY_FLIPS.length)];
    const newNotif = {
      id: Date.now(),
      user: randomUser,
      text: `just flipped ${randomFlip.item}`,
      profit: randomFlip.profit,
      time: "Just now",
      img: randomFlip.img,
      verified: true,
    };
    setNotifications((prev) => [newNotif, ...prev.slice(0, 7)]);
  };

  return (
    <div className="space-y-8 text-left">
      {/* Top Banner & Greeting */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#4f7dff]">
              {greeting}, LEVI
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#10b981] bg-[#10b981]/15 px-2 py-0.5 rounded-full border border-[#10b981]/30">
              <span className="size-1.5 rounded-full bg-[#10b981] animate-ping" />
              Pro Member
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 tracking-tight">
            Resale Command Center
          </h1>
          <p className="text-xs sm:text-sm text-[#9aa1ae] mt-0.5">
            Real-time eBay market comps, instant flaw calculations & community activity.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigateTab("scanner")}
            className="h-10 px-4 rounded-xl bg-[#4f7dff] hover:bg-[#6d93ff] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#4f7dff]/25 flex items-center gap-2 cursor-pointer transition-all"
          >
            <Search className="size-4" />
            <span>Launch Live Scanner</span>
          </button>
          <button
            type="button"
            onClick={onOpenSell}
            className="h-10 px-4 rounded-xl bg-[#13151b] border border-white/10 hover:bg-[#1a1d25] text-white font-medium text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-colors"
          >
            <Plus className="size-4 text-[#10b981]" />
            <span>Post a flip</span>
          </button>
        </div>
      </div>

      {/* Scrolling Deal Ticker Banner */}
      <div className="rounded-xl bg-[#0c0d11] border border-white/10 p-3 overflow-hidden shadow-md relative">
        <div className="flex items-center gap-3">
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-[#10b981] bg-[#10b981]/15 px-2.5 py-1 rounded-md border border-[#10b981]/30 flex items-center gap-1.5">
            <Zap className="size-3 text-[#10b981] animate-pulse" />
            LIVE TICKER
          </span>

          <div className="overflow-hidden whitespace-nowrap w-full">
            <div className="inline-flex animate-marquee gap-8 items-center">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((deal, i) => (
                <div key={i} className="inline-flex items-center gap-2 text-xs">
                  <span className="font-semibold text-white">{deal.text}</span>
                  <span className="text-[#9aa1ae]">{deal.detail}</span>
                  <span className="font-extrabold text-[#10b981] bg-[#10b981]/10 px-1.5 py-0.5 rounded text-[11px]">
                    {deal.profit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top Grid: #1 Pick Spotlight + Live Community Notification Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* #1 Pick Spotlight Card (7 cols) */}
        <Tilt3DCard maxTilt={8} glowColor="green" depth={12} className="lg:col-span-7 rounded-2xl">
          <div className="rounded-2xl bg-[#0c0d11] border border-white/10 p-6 sm:p-7 shadow-2xl flex flex-col justify-between relative overflow-hidden group h-full">
            {/* Subtle Top-Right Ambient Glow */}
            <div className="absolute top-0 right-0 size-48 bg-[#4f7dff]/10 blur-3xl pointer-events-none rounded-full" />

            <div className="space-y-4 relative z-10">
              {/* Header Badge */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#10b981] bg-[#10b981]/15 border border-[#10b981]/30 px-3 py-1 rounded-full">
                  <Award className="size-4" />
                  #1 PICK SPOTLIGHT FLIP
                </span>
                <span className="text-xs text-[#9aa1ae] flex items-center gap-1">
                  <Clock className="size-3.5" /> Updated 10m ago
                </span>
              </div>

              {/* Product Highlight Layout */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pt-2">
                <div className="relative shrink-0">
                  <img
                    src="photo://Nike Dunk Low Panda sneakers product shot"
                    alt="Nike Dunk Low Panda"
                    className="size-28 sm:size-32 object-cover rounded-2xl border border-white/10 bg-[#13151b] shadow-xl group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-2 right-2 bg-[#060709]/90 text-white text-[10px] font-mono px-2 py-0.5 rounded border border-white/20">
                    Size 10.5
                  </span>
                </div>

                <div className="space-y-2 flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                    Nike Dunk Low "Panda" (2023)
                  </h3>
                  <p className="text-xs text-[#9aa1ae] leading-relaxed">
                    Verified eBay completed sales show steady velocity. High liquidity sneaker with 140+ pairs sold this week.
                  </p>

                  {/* Pricing Pills */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <div className="bg-[#13151b] px-3 py-1.5 rounded-lg border border-white/5">
                      <span className="text-[10px] text-[#9aa1ae] block">Buy Price</span>
                      <span className="text-sm font-bold text-white">$48.00</span>
                    </div>
                    <div className="bg-[#13151b] px-3 py-1.5 rounded-lg border border-white/5">
                      <span className="text-[10px] text-[#9aa1ae] block">Sold Avg</span>
                      <span className="text-sm font-bold text-white">$118.00</span>
                    </div>
                    <div className="bg-[#10b981]/15 border border-[#10b981]/30 px-3 py-1.5 rounded-lg">
                      <span className="text-[10px] text-[#10b981] font-semibold block">Net Profit</span>
                      <span className="text-sm font-extrabold text-[#10b981]">+$56.40</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-4 text-xs text-[#9aa1ae]">
                <span>ROI: <strong className="text-white font-bold">+117.5%</strong></span>
                <span>Speed: <strong className="text-white font-bold">~4 days</strong></span>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab("scanner")}
                className="bg-[#4f7dff] hover:bg-[#6d93ff] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md shadow-[#4f7dff]/25 transition-all hover:scale-105"
              >
                <span>Scan Comps</span>
                <ArrowUpRight className="size-4" />
              </button>
            </div>
          </div>
        </Tilt3DCard>

        {/* Real-time Notification Feed (5 cols) */}
        <Tilt3DCard maxTilt={8} glowColor="blue" depth={12} className="lg:col-span-5 rounded-2xl">
          <div className="rounded-2xl bg-[#0c0d11] border border-white/10 p-5 sm:p-6 shadow-2xl flex flex-col justify-between h-full">
          <div className="space-y-4">
            {/* Header with Pulse & Trigger button */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="size-2.5 rounded-full bg-[#10b981] animate-ping" />
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Bell className="size-4 text-[#4f7dff]" />
                  <span>Live Community Feed</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={handleSimulateNotification}
                title="Simulate new live flip transaction"
                className="p-1.5 text-[#9aa1ae] hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer text-xs flex items-center gap-1"
              >
                <RefreshCw className="size-3.5" />
                <span className="hidden sm:inline text-[11px]">Live activity</span>
              </button>
            </div>

            <p className="text-xs text-[#9aa1ae]">
              Real-time activity feed from verified community members flipping on eBay.
            </p>

            {/* List of Notification Cards */}
            <div className="space-y-2.5 max-h-[310px] overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {notifications.map((notif) => (
                  <motion.div
                    key={notif.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-3 rounded-xl bg-[#13151b] border border-white/5 flex items-center justify-between gap-3 hover:border-[#4f7dff]/30 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={notif.img}
                        alt={notif.user}
                        className="size-10 object-cover rounded-lg bg-[#060709] border border-white/10 shrink-0"
                      />
                      <div className="min-w-0 text-left">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-white truncate">{notif.user}</span>
                          <CheckCircle2 className="size-3 text-[#10b981] shrink-0" />
                        </div>
                        <p className="text-[11px] text-[#9aa1ae] truncate">{notif.text}</p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs font-extrabold text-[#10b981] block">
                        {notif.profit}
                      </span>
                      <span className="text-[10px] text-[#5d6470]">{notif.time}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-white/10 text-center">
            <span className="text-[11px] text-[#5d6470] font-mono">
              ⚡ Over 1,420 community flips recorded this week
            </span>
          </div>
        </div>
        </Tilt3DCard>
      </div>

      {/* Interactive Profit Tools: Profit per flip & Flips per month Sliders */}
      <Tilt3DCard maxTilt={4} glowColor="green" depth={8} className="rounded-2xl">
        <div className="rounded-2xl bg-[#0c0d11] border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Calculator className="size-5 text-[#4f7dff]" />
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Flipping Income Calculator
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#9aa1ae] mt-1">
                Adjust the sliders below to calculate your projected net monthly and annual income.
              </p>
            </div>
          <span className="text-xs font-semibold text-[#93b1ff] bg-[#111a33] px-3 py-1 rounded-full border border-[#4f7dff]/30 self-start sm:self-auto">
            13.25% eBay fees pre-calculated
          </span>
        </div>
        </div>

        {/* Sliders and Rolling Digit Result Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
          {/* Sliders Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Slider 1: Profit per Flip */}
            <div className="space-y-3 bg-[#13151b] p-5 rounded-xl border border-white/5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase tracking-wider text-white">
                  Average Profit per Flip
                </label>
                <span className="text-lg font-extrabold text-[#10b981] bg-[#10b981]/15 px-3 py-1 rounded-lg border border-[#10b981]/30">
                  +${profitPerFlip}
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="250"
                step="5"
                value={profitPerFlip}
                onChange={(e) => setProfitPerFlip(Number(e.target.value))}
                className="w-full h-2 bg-[#060709] rounded-lg appearance-none cursor-pointer accent-[#4f7dff]"
              />
              <div className="flex justify-between text-[11px] text-[#5d6470] font-mono">
                <span>$10 (Quick flip)</span>
                <span>$100 (High-end)</span>
                <span>$250 (Grail flip)</span>
              </div>
            </div>

            {/* Slider 2: Flips per Month */}
            <div className="space-y-3 bg-[#13151b] p-5 rounded-xl border border-white/5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase tracking-wider text-white">
                  Flips per Month
                </label>
                <span className="text-lg font-extrabold text-[#4f7dff] bg-[#111a33] px-3 py-1 rounded-lg border border-[#4f7dff]/30">
                  {flipsPerMonth} items/mo
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                step="1"
                value={flipsPerMonth}
                onChange={(e) => setFlipsPerMonth(Number(e.target.value))}
                className="w-full h-2 bg-[#060709] rounded-lg appearance-none cursor-pointer accent-[#4f7dff]"
              />
              <div className="flex justify-between text-[11px] text-[#5d6470] font-mono">
                <span>1 item (Side hustle)</span>
                <span>30 items (Part-time)</span>
                <span>100 items (Full-time)</span>
              </div>
            </div>
          </div>

          {/* Results Display Column (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#111a33] to-[#0c0d11] p-6 rounded-2xl border border-[#4f7dff]/40 space-y-6 text-center sm:text-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#93b1ff]">
                Projected Net Monthly Income
              </span>
              <motion.div
                key={monthlyNet}
                initial={{ scale: 0.95, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-4xl sm:text-5xl font-extrabold text-[#10b981] mt-1 tracking-tight"
              >
                ${monthlyNet.toLocaleString()}.00
              </motion.div>
              <p className="text-xs text-[#9aa1ae] mt-1">
                Net profit into your bank account after all fees
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <div>
                <span className="text-xs text-[#9aa1ae] block">Annualized Projection</span>
                <span className="text-2xl font-bold text-white">
                  ${annualNet.toLocaleString()}.00 /yr
                </span>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab("revenue")}
                className="btn-primary px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <span>Track in Revenue</span>
                <TrendingUp className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      </Tilt3DCard>
    </div>
  );
}