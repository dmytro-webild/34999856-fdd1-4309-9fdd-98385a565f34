import { useState, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar } from "lucide-react";
import Media from "@/components/kit/Media";

export interface DailyPoint {
  index: number;
  date: string;
  portfolioValue: number;
  dailyProfit: number;
  flipsCount: number;
  roi: number;
  ebayFees: number;
  itemTitle: string;
  itemPhoto: string;
  buyPrice: number;
  sellPrice: number;
  acceleration: number;
}

interface ExponentialProfitChartProps {
  timeRange: string;
  onSelectPoint?: (point: DailyPoint | null) => void;
}

export default function ExponentialProfitChart({
  timeRange,
  onSelectPoint,
}: ExponentialProfitChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  // Generate smooth exponential datasets based on range
  const dataPoints: DailyPoint[] = useMemo(() => {
    let daysCount = 30;
    let startVal = 850;
    let endVal = 4850;
    let startDate = new Date(2026, 9, 1); // Oct 1, 2026

    if (timeRange === "1W") {
      daysCount = 7;
      startVal = 3900;
      endVal = 4850;
      startDate = new Date(2026, 10, 25);
    } else if (timeRange === "1M") {
      daysCount = 30;
      startVal = 2100;
      endVal = 4850;
      startDate = new Date(2026, 10, 2);
    } else if (timeRange === "3M") {
      daysCount = 45;
      startVal = 1100;
      endVal = 4850;
      startDate = new Date(2026, 8, 15);
    } else if (timeRange === "6M") {
      daysCount = 60;
      startVal = 450;
      endVal = 4850;
      startDate = new Date(2026, 5, 1);
    } else if (timeRange === "1Y" || timeRange === "All") {
      daysCount = 90;
      startVal = 150;
      endVal = 4850;
      startDate = new Date(2026, 0, 15);
    }

    const itemsPool = [
      { title: "Nike Dunk Low Panda (Size 10.5)", photo: "photo://Nike Dunk Low Panda sneakers product shot", buy: 48, sell: 118 },
      { title: "Carhartt Detroit Work Jacket", photo: "photo://Carhartt Detroit workwear jacket product shot", buy: 95, sell: 165 },
      { title: "Nintendo Switch OLED Edition", photo: "photo://Nintendo Switch OLED gaming console product shot", buy: 180, sell: 285 },
      { title: "Vintage Levi's 501s Denim", photo: "https://img.b2bpic.net/free-photo/spring-wardrobe-switch-flat-lay_23-2150264151.jpg", buy: 25, sell: 78 },
      { title: "AirPods Pro Gen 2", photo: "https://img.b2bpic.net/free-photo/wireless-inear-headphones-with-case-pink-background-flat-lay_169016-23020.jpg", buy: 65, sell: 140 },
      { title: "Canon AE-1 35mm Film Camera", photo: "photo://Canon AE-1 vintage 35mm film camera product shot", buy: 45, sell: 130 },
      { title: "PSA 10 Charizard Holo Slab", photo: "photo://PSA graded Pokemon Charizard trading card slab product shot", buy: 120, sell: 310 },
    ];

    const points: DailyPoint[] = [];

    for (let i = 0; i < daysCount; i++) {
      const progress = i / (daysCount - 1);
      // Exponential curve formula: y = start + (end - start) * (progress ^ 2.2)
      const expFactor = Math.pow(progress, 2.2);
      const portfolioValue = Math.round((startVal + (endVal - startVal) * expFactor) * 100) / 100;

      // Daily profit delta
      const prevVal = i === 0 ? startVal * 0.95 : points[i - 1].portfolioValue;
      const dailyProfit = Math.max(0, Math.round((portfolioValue - prevVal) * 100) / 100);

      const d = new Date(startDate);
      d.setDate(d.getDate() + Math.floor(i * (90 / daysCount)));
      const dateStr = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

      const poolItem = itemsPool[i % itemsPool.length];
      const ebayFees = Math.round(poolItem.sell * 0.1325 * 100) / 100;
      const roi = Math.round(((poolItem.sell - poolItem.buy - ebayFees) / poolItem.buy) * 1000) / 10;
      const accel = Math.round((12 + expFactor * 45) * 10) / 10;

      points.push({
        index: i,
        date: dateStr,
        portfolioValue,
        dailyProfit: dailyProfit || 42.5,
        flipsCount: Math.floor(1 + (i % 3)),
        roi,
        ebayFees,
        itemTitle: poolItem.title,
        itemPhoto: poolItem.photo,
        buyPrice: poolItem.buy,
        sellPrice: poolItem.sell,
        acceleration: accel,
      });
    }

    return points;
  }, [timeRange]);

  // SVG dimensions
  const svgWidth = 800;
  const svgHeight = 260;
  const paddingX = 20;
  const paddingY = 30;

  const minVal = dataPoints[0].portfolioValue * 0.9;
  const maxVal = dataPoints[dataPoints.length - 1].portfolioValue * 1.05;

  // Compute SVG coordinates for each point
  const coords = useMemo(() => {
    return dataPoints.map((pt, idx) => {
      const x = paddingX + (idx / (dataPoints.length - 1)) * (svgWidth - 2 * paddingX);
      const normY = (pt.portfolioValue - minVal) / (maxVal - minVal);
      const y = svgHeight - paddingY - normY * (svgHeight - 2 * paddingY);
      return { x, y, pt };
    });
  }, [dataPoints, minVal, maxVal]);

  // Construct smooth cubic Bezier path string
  const pathD = useMemo(() => {
    if (coords.length < 2) return "";
    let d = `M ${coords[0].x},${coords[0].y}`;

    for (let i = 0; i < coords.length - 1; i++) {
      const p0 = coords[Math.max(0, i - 1)];
      const p1 = coords[i];
      const p2 = coords[i + 1];
      const p3 = coords[Math.min(coords.length - 1, i + 2)];

      // Control points calculation for smooth Catmull-Rom to Cubic Bezier
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
    }
    return d;
  }, [coords]);

  const fillD = useMemo(() => {
    if (!pathD) return "";
    const lastCoord = coords[coords.length - 1];
    const firstCoord = coords[0];
    return `${pathD} L ${lastCoord.x},${svgHeight} L ${firstCoord.x},${svgHeight} Z`;
  }, [pathD, coords]);

  // Interactive Mouse / Touch Position Handler
  const handlePointerMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relX = clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, relX / rect.width));

    const nearestIdx = Math.round(ratio * (dataPoints.length - 1));
    setHoverIndex(nearestIdx);
    if (onSelectPoint) {
      onSelectPoint(dataPoints[nearestIdx]);
    }
  };

  const activePoint = hoverIndex !== null ? coords[hoverIndex] : coords[coords.length - 1];

  return (
    <div className="relative w-full select-none" ref={containerRef}>
      {/* Top Header metrics summary during drag */}
      <div className="flex items-center justify-between pb-3 text-xs border-b border-white/5 mb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#10b981]/15 text-[#10b981] font-mono font-semibold text-[11px] border border-[#10b981]/30">
            <span className="size-1.5 rounded-full bg-[#10b981] animate-ping" />
            Smooth Exponential Trajectory
          </span>
          <span className="text-[#9aa1ae] text-[11px] hidden sm:inline">
            Drag or hover anywhere across the curve to inspect daily profit breakdowns
          </span>
        </div>

        {hoverIndex !== null && (
          <span className="text-xs text-[#10b981] font-bold font-mono">
            Scrubbing: {activePoint.pt.date}
          </span>
        )}
      </div>

      {/* SVG Canvas Container */}
      <div
        className="relative w-full h-56 sm:h-64 cursor-crosshair overflow-visible touch-none"
        onMouseMove={(e) => handlePointerMove(e.clientX)}
        onMouseDown={(e) => handlePointerMove(e.clientX)}
        onMouseLeave={() => {
          setHoverIndex(null);
          if (onSelectPoint) onSelectPoint(null);
        }}
        onTouchMove={(e) => {
          if (e.touches[0]) handlePointerMove(e.touches[0].clientX);
        }}
        onTouchEnd={() => {
          setHoverIndex(null);
          if (onSelectPoint) onSelectPoint(null);
        }}
      >
        <svg
          className="w-full h-full overflow-visible"
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          preserveAspectRatio="none"
        >
          <defs>
            {/* Soft Translucent Green Area Gradient */}
            <linearGradient id="exponentialGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#10b981" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
            </linearGradient>

            {/* Glowing Laser Stroke Filter */}
            <filter id="neonLineGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Grid dashed horizontal lines */}
          {[0.2, 0.5, 0.8].map((ratio, idx) => {
            const yPos = svgHeight * ratio;
            return (
              <line
                key={idx}
                x1="0"
                y1={yPos}
                x2={svgWidth}
                y2={yPos}
                stroke="rgba(255, 255, 255, 0.05)"
                strokeDasharray="4 4"
              />
            );
          })}

          {/* Exponential Gradient Area */}
          <path d={fillD} fill="url(#exponentialGlow)" />

          {/* Exponential Main Green Path Line */}
          <path
            d={pathD}
            fill="none"
            stroke="#10b981"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#neonLineGlow)"
          />

          {/* Crosshair Laser Line on hover/drag */}
          {activePoint && (
            <g className="transition-all duration-75">
              <line
                x1={activePoint.x}
                y1="0"
                x2={activePoint.x}
                y2={svgHeight}
                stroke="#10b981"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                opacity="0.75"
              />

              {/* Pulsing Target Dot */}
              <circle cx={activePoint.x} cy={activePoint.y} r="8" fill="#10b981" opacity="0.3" className="animate-ping" />
              <circle cx={activePoint.x} cy={activePoint.y} r="6" fill="#10b981" stroke="#060709" strokeWidth="2" />
              <circle cx={activePoint.x} cy={activePoint.y} r="2.5" fill="#ffffff" />
            </g>
          )}
        </svg>

        {/* High-Precision Floating Breakdown HUD Tooltip Card */}
        <AnimatePresence>
          {hoverIndex !== null && activePoint && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute pointer-events-none z-30 p-4 rounded-xl bg-[#0c0d11]/95 border border-[#10b981]/40 shadow-2xl backdrop-blur-md w-72 text-left"
              style={{
                left: `${Math.min(Math.max((activePoint.x / svgWidth) * 100, 15), 85)}%`,
                top: `${Math.max((activePoint.y / svgHeight) * 100 - 90, 5)}%`,
                transform: "translateX(-50%)",
              }}
            >
              <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-2">
                <span className="text-[11px] font-mono font-bold text-[#9aa1ae] flex items-center gap-1">
                  <Calendar className="size-3 text-[#10b981]" />
                  {activePoint.pt.date}
                </span>
                <span className="text-[10px] font-semibold text-[#10b981] bg-[#10b981]/15 px-2 py-0.5 rounded-full border border-[#10b981]/30">
                  +{activePoint.pt.acceleration}% Exp. Growth
                </span>
              </div>

              {/* Daily metrics */}
              <div className="space-y-1.5 mb-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-[11px] text-[#9aa1ae]">Daily Net Profit:</span>
                  <span className="text-sm font-extrabold text-[#10b981]">
                    +${activePoint.pt.dailyProfit.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-baseline">
                  <span className="text-[11px] text-[#9aa1ae]">Cumulative Total:</span>
                  <span className="text-xs font-bold text-white font-mono">
                    ${activePoint.pt.portfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              {/* Sample eBay flip on that date */}
              <div className="p-2.5 rounded-lg bg-[#13151b] border border-white/5 space-y-1.5">
                <div className="flex items-center gap-2">
                  <Media
                    src={activePoint.pt.itemPhoto}
                    alt={activePoint.pt.itemTitle}
                    className="size-8 rounded object-cover border border-white/10"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold text-white truncate">
                      {activePoint.pt.itemTitle}
                    </p>
                    <p className="text-[10px] text-[#9aa1ae]">
                      Bought ${activePoint.pt.buyPrice} → eBay Sold ${activePoint.pt.sellPrice}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[10px]">
                  <span className="text-[#9aa1ae]">eBay Fee (13.25%): -${activePoint.pt.ebayFees}</span>
                  <span className="text-[#10b981] font-bold">+{activePoint.pt.roi}% ROI</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Date ticks under chart */}
      <div className="flex justify-between text-[10px] font-mono text-[#5d6470] pt-2">
        <span>{dataPoints[0].date}</span>
        <span>{dataPoints[Math.floor(dataPoints.length * 0.33)].date}</span>
        <span>{dataPoints[Math.floor(dataPoints.length * 0.66)].date}</span>
        <span className="text-[#10b981] font-bold">{dataPoints[dataPoints.length - 1].date}</span>
      </div>
    </div>
  );
}
