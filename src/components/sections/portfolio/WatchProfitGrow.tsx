import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { TrendingUp, ArrowUpRight } from "lucide-react";

const FLIP_HISTORY = [
  { date: "Oct 04", item: "AirPods Pro Gen 2", buy: "$65", sell: "$140", profit: 52, accum: 52 },
  { date: "Oct 12", item: "Carhartt Work Jacket", buy: "$32", sell: "$95", profit: 42, accum: 94 },
  { date: "Oct 19", item: "Nike Dunk Low Panda", buy: "$48", sell: "$118", profit: 56, accum: 150 },
  { date: "Nov 02", item: "Vintage Levi's 501s", buy: "$18", sell: "$68", profit: 38, accum: 188 },
  { date: "Nov 15", item: "Nintendo Switch OLED", buy: "$140", sell: "$245", profit: 75, accum: 263 },
  { date: "Nov 28", item: "Canon AE-1 Camera", buy: "$45", sell: "$130", profit: 68, accum: 331 },
  { date: "Dec 01", item: "PSA 10 Charizard Card", buy: "$120", sell: "$280", profit: 125, accum: 456 },
];

export default function WatchProfitGrow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });
  const [totalDisplay, setTotalDisplay] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = 4285;
      const duration = 1500;
      const stepTime = 20;
      const steps = duration / stepTime;
      const increment = end / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setTotalDisplay(end);
          clearInterval(timer);
        } else {
          setTotalDisplay(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    } else {
      setTotalDisplay(0);
    }
  }, [isInView]);

  return (
    <section id="portfolio" ref={containerRef} className="py-[var(--section-space)] relative bg-[#060709] border-b border-white/5 overflow-hidden">
      {/* Soft background radial light */}
      <div className="pointer-events-none absolute bottom-0 right-0 size-[500px] bg-[#10b981]/10 blur-3xl rounded-full" />

      <div className="mx-auto w-[var(--container)] flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/30 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            Portfolio Tracker
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Watch your profit grow.
          </h2>
          <p className="text-[#9aa1ae] text-base sm:text-lg max-w-xl">
            Log your completed sales to track cumulative net margin, ROI growth, and total profit over time.
          </p>
        </motion.div>

        {/* Big Profit Dashboard Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 w-full max-w-4xl bg-[#0c0d11] rounded-2xl border border-white/10 p-6 sm:p-10 shadow-2xl backdrop-blur-xl text-left"
        >
          {/* Header Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-8 border-b border-white/10 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9aa1ae]">Total Net Profit Tracked</p>
              <p className="text-4xl font-extrabold text-[#10b981] mt-1 font-mono tracking-tight">
                ${totalDisplay.toLocaleString()}.00
              </p>
            </div>
            <div className="border-l border-white/10 pl-0 sm:pl-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9aa1ae]">Average Flip ROI</p>
              <p className="text-2xl font-bold text-white mt-1 flex items-center gap-1.5">
                +94.2%
                <span className="text-xs text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 rounded font-semibold">
                  <ArrowUpRight className="size-3.5 inline" /> +12.4% vs avg
                </span>
              </p>
            </div>
            <div className="border-l border-white/10 pl-0 sm:pl-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9aa1ae]">Successful Flips</p>
              <p className="text-2xl font-bold text-white mt-1">42 Completed</p>
            </div>
          </div>

          {/* Animated Step-Climbing Green Line Chart */}
          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between text-xs font-semibold text-[#9aa1ae] uppercase tracking-wider">
              <span className="flex items-center gap-1.5 text-[#10b981]">
                <TrendingUp className="size-4" />
                Step-Climbing Profit Trajectory
              </span>
              <span>Last 7 Recorded Flips</span>
            </div>

            {/* SVG Step Chart */}
            <div className="relative h-48 w-full bg-[#13151b] rounded-xl p-4 border border-white/5 flex items-end">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 700 140" preserveAspectRatio="none">
                {/* Grid lines */}
                <line x1="0" y1="30" x2="700" y2="30" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                <line x1="0" y1="70" x2="700" y2="70" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                <line x1="0" y1="110" x2="700" y2="110" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />

                {/* Step Line Path */}
                <motion.path
                  d="M 10 130 H 100 V 110 H 200 V 90 H 300 V 75 H 400 V 55 H 500 V 38 H 600 V 15 H 690"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />

                {/* Step dots */}
                {[
                  { x: 100, y: 110 },
                  { x: 200, y: 90 },
                  { x: 300, y: 75 },
                  { x: 400, y: 55 },
                  { x: 500, y: 38 },
                  { x: 600, y: 15 },
                ].map((pt, idx) => (
                  <motion.circle
                    key={idx}
                    cx={pt.x}
                    cy={pt.y}
                    r="5"
                    fill="#10b981"
                    stroke="#0c0d11"
                    strokeWidth="2"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: 0.2 + idx * 0.18 }}
                  />
                ))}
              </svg>
            </div>

            {/* Recent Flips List below chart */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2">
              {FLIP_HISTORY.slice(3).map((item, idx) => (
                <div key={idx} className="bg-[#13151b] p-3 rounded-xl border border-white/5 text-xs space-y-1">
                  <div className="flex justify-between text-[#9aa1ae]">
                    <span>{item.date}</span>
                    <span className="text-[#10b981] font-bold">+${item.profit}</span>
                  </div>
                  <p className="font-semibold text-white truncate">{item.item}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
