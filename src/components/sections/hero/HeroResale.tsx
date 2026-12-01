import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { ArrowRight, TrendingUp, CheckCircle2, Sparkles } from "lucide-react";

type Button = { text: string; href: string };

type HeroResaleProps = {
  badge?: { label?: string; text: string; href?: string };
  primaryButton?: Button;
  secondaryButton?: Button;
};

const TICKER_ITEMS = [
  { name: "Nike Dunk Low Panda", bought: "$48", sells: "$118", profit: "+$56 profit", image: "photo://Nike Dunk Low Panda sneakers product shot" },
  { name: "Carhartt Work Jacket", bought: "$32", sells: "$95", profit: "+$42 profit", image: "photo://Carhartt work jacket product shot" },
  { name: "Vintage Levi's 501s", bought: "$18", sells: "$68", profit: "+$38 profit", image: "photo://vintage Levis 501s jeans product shot" },
  { name: "Nintendo Switch OLED", bought: "$140", sells: "$245", profit: "+$75 profit", image: "photo://Nintendo Switch OLED console product shot" },
  { name: "AirPods Pro Gen 2", bought: "$65", sells: "$140", profit: "+$52 profit", image: "photo://AirPods Pro wireless earbuds product shot" },
  { name: "PSA 10 Charizard Card", bought: "$120", sells: "$280", profit: "+$125 profit", image: "photo://graded trading card PSA slab product shot" },
  { name: "Canon AE-1 Film Camera", bought: "$45", sells: "$130", profit: "+$68 profit", image: "photo://vintage 35mm film camera product shot" },
];

export default function HeroResale({
  badge = { label: "EARLY ACCESS", text: "6 profitable flips ready to analyze", href: "#calculator" },
  primaryButton = { text: "Start flipping", href: "#contact" },
  secondaryButton = { text: "How it works", href: "#how-it-works" },
}: HeroResaleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const isCardInView = useInView(cardRef, { once: false, amount: 0.3 });

  // 3D Tilt on scroll effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5], [12, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.94, 1]);

  // Count up animation for $56 profit
  const [countProfit, setCountProfit] = useState(0);

  useEffect(() => {
    if (isCardInView) {
      let start = 0;
      const end = 56;
      const duration = 1200; // ms
      const stepTime = 20;
      const steps = duration / stepTime;
      const increment = end / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCountProfit(end);
          clearInterval(timer);
        } else {
          setCountProfit(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    } else {
      setCountProfit(0);
    }
  }, [isCardInView]);

  return (
    <section ref={containerRef} className="relative pt-28 pb-16 overflow-hidden">
      {/* Background radial glows */}
      <div className="pointer-events-none absolute top-0 left-0 size-[500px] bg-gradient-to-br from-[#4f7dff]/20 via-transparent to-transparent blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 size-[500px] bg-gradient-to-tl from-[#10b981]/15 via-transparent to-transparent blur-3xl" />

      <div className="mx-auto w-[var(--container)] flex flex-col items-center text-center z-10 relative">
        {/* Badge */}
        {badge?.text && (
          <motion.a
            href={badge.href || "#"}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#0c0d11] border border-white/10 px-3.5 py-1.5 shadow-lg mb-6 hover:border-[#4f7dff]/50 transition-colors"
          >
            {badge.label && (
              <span className="bg-[#111a33] text-[#93b1ff] text-[length:var(--text-label)] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full">
                {badge.label}
              </span>
            )}
            <span className="text-foreground/90 text-sm font-medium">{badge.text}</span>
            <ArrowRight className="size-3.5 text-[#4f7dff]" />
          </motion.a>
        )}

        {/* Headline with animated "flips" gradient & "money" SVG underline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white max-w-4xl leading-[1.1]"
        >
          Find the{" "}
          <span className="bg-gradient-to-r from-[#4f7dff] via-[#6d93ff] to-[#10b981] bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient_4s_ease_infinite]">
            flips
          </span>{" "}
          that make{" "}
          <span className="relative inline-block text-white">
            money.
            <svg
              className="absolute -bottom-2 left-0 w-full h-3 text-[#10b981]"
              viewBox="0 0 100 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M3 8C25 3 75 3 97 8"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
              />
            </svg>
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-[#9aa1ae] max-w-2xl leading-relaxed"
        >
          Real sold prices, fees taken out, flaws priced in. Your best picks, ranked.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={primaryButton.href}
            className="btn-primary h-12 px-6 rounded-xl text-base font-semibold flex items-center gap-2 shadow-lg shadow-[#4f7dff]/25"
          >
            {primaryButton.text}
            <ArrowRight className="size-4" />
          </a>
          <a
            href={secondaryButton.href}
            className="btn-secondary h-12 px-6 rounded-xl text-base font-medium flex items-center gap-2"
          >
            {secondaryButton.text}
          </a>
        </motion.div>

        {/* Ticker under hero */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 w-full max-w-5xl overflow-hidden py-3 bg-[#0c0d11]/80 backdrop-blur-md rounded-2xl border border-white/10"
        >
          <div className="flex items-center gap-2 px-4 mb-2 text-xs font-semibold uppercase tracking-wider text-[#9aa1ae]">
            <Sparkles className="size-3.5 text-[#10b981]" />
            <span>Example flips live stream</span>
          </div>
          <div className="relative w-full flex overflow-x-hidden">
            <div className="animate-marquee flex items-center gap-6 whitespace-nowrap py-1">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 bg-[#13151b] px-3.5 py-1.5 rounded-xl border border-white/5 shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-8 object-cover rounded-lg bg-black/40"
                  />
                  <div className="text-left leading-tight">
                    <p className="text-xs font-medium text-white">{item.name}</p>
                    <p className="text-[10px] text-[#9aa1ae]">
                      Bought {item.bought} → Sells {item.sells}
                    </p>
                  </div>
                  <span className="bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/30 text-xs font-bold px-2 py-0.5 rounded-md">
                    {item.profit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Floating 3D Tilting App Preview Dashboard Card */}
        <motion.div
          ref={cardRef}
          style={{ rotateX, scale, perspective: 1000 }}
          className="mt-12 w-full max-w-4xl transition-all duration-300 transform-gpu"
        >
          <div className="relative rounded-2xl border border-white/10 bg-[#0c0d11] p-6 sm:p-8 shadow-2xl backdrop-blur-xl overflow-hidden group">
            {/* Soft inner glow */}
            <div className="pointer-events-none absolute -top-24 -left-24 size-96 bg-[#4f7dff]/15 rounded-full blur-3xl group-hover:bg-[#4f7dff]/25 transition-all" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 size-96 bg-[#10b981]/15 rounded-full blur-3xl" />

            {/* Top Bar / Header of Mock App */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-[#111a33] text-[#4f7dff] border border-[#4f7dff]/30">
                  <TrendingUp className="size-5" />
                </div>
                <div className="text-left">
                  <h3 className="text-base font-bold text-white leading-none">FINDR Intelligence Dashboard</h3>
                  <p className="text-xs text-[#9aa1ae] mt-1">Live comp analysis & ROI calculator</p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20 text-xs font-semibold px-3 py-1 rounded-full">
                <CheckCircle2 className="size-3.5" />
                Verified Sales Comps
              </span>
            </div>

            {/* Main Deal Card inside Dashboard */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Product Photo */}
              <div className="md:col-span-5 relative group/img overflow-hidden rounded-xl border border-white/10 bg-[#13151b] p-3">
                <img
                  src="photo://Nike Dunk Low Panda sneakers product shot"
                  alt="Nike Dunk Low Panda sneakers"
                  className="w-full h-48 object-cover rounded-lg group-hover/img:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-5 left-5 bg-black/80 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-md border border-white/10">
                  Sneakers • Size 10.5
                </span>
              </div>

              {/* Deal Specs & Profit */}
              <div className="md:col-span-7 flex flex-col justify-center text-left space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4f7dff] bg-[#111a33] px-2.5 py-1 rounded-md border border-[#4f7dff]/30">
                    High ROI Deal
                  </span>
                  <span className="text-xs text-[#9aa1ae]">Market: eBay & StockX Comps</span>
                </div>

                <h4 className="text-xl font-bold text-white">Nike Dunk Low "Panda" (2023)</h4>

                {/* Price flow */}
                <div className="flex items-center gap-3 bg-[#13151b] p-3 rounded-xl border border-white/5">
                  <div>
                    <p className="text-xs text-[#9aa1ae]">Target Buy</p>
                    <p className="text-lg font-bold text-white">$48.00</p>
                  </div>
                  <ArrowRight className="size-4 text-[#4f7dff] mx-2" />
                  <div>
                    <p className="text-xs text-[#9aa1ae]">Est. Market Sale</p>
                    <p className="text-lg font-bold text-white">$118.00</p>
                  </div>
                </div>

                {/* Big Green Profit Display */}
                <div className="bg-[#10b981]/10 border border-[#10b981]/30 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#10b981]">Net Profit (After Fees & Shipping)</p>
                    <p className="text-3xl font-extrabold text-[#10b981] mt-0.5">
                      +${countProfit} profit
                    </p>
                  </div>
                  <div className="text-right hidden sm:block">
                    <span className="text-xs text-[#10b981] bg-[#10b981]/20 px-2.5 py-1 rounded-lg font-bold">
                      +116% ROI
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
