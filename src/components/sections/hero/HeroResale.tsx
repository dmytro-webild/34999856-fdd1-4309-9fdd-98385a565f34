import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { ArrowRight, Search, CheckCircle2 } from "lucide-react";
import CardCylinder from "@/components/animation/CardCylinder";

type Button = { text: string; href: string; onClick?: () => void };

type HeroResaleProps = {
  badge?: { label?: string; text: string; href?: string };
  primaryButton?: Button;
  secondaryButton?: Button;
  onOpenAuth?: () => void;
};

const CAROUSEL_ITEMS = [
  {
    src: "photo://Nike Dunk Low Panda sneakers product shot",
    alt: "Nike Dunk Low Panda",
    title: "Nike Dunk Low Panda",
    tag: "$48 → $118 · +$56",
  },
  {
    src: "photo://Carhartt Detroit workwear jacket product shot",
    alt: "Carhartt Detroit jacket",
    title: "Carhartt Detroit jacket",
    tag: "$32 → $95 · +$42",
  },
  {
    src: "photo://vintage Levis 501s denim jeans product shot",
    alt: "Vintage Levi's 501s",
    title: "Vintage Levi's 501s",
    tag: "$18 → $68 · +$38",
  },
  {
    src: "photo://Nintendo Switch OLED gaming console product shot",
    alt: "Nintendo Switch OLED",
    title: "Nintendo Switch OLED",
    tag: "$140 → $245 · +$75",
  },
  {
    src: "photo://AirPods Pro wireless earbuds product shot",
    alt: "AirPods Pro",
    title: "AirPods Pro",
    tag: "$65 → $140 · +$52",
  },
  {
    src: "photo://PSA graded Pokemon trading card slab product shot",
    alt: "PSA graded card",
    title: "PSA graded card",
    tag: "$120 → $280 · +$125",
  },
  {
    src: "photo://Canon AE-1 vintage 35mm film camera product shot",
    alt: "Canon AE-1",
    title: "Canon AE-1",
    tag: "$45 → $130 · +$68",
  },
];

export default function HeroResale({
  badge = { label: "EARLY ACCESS", text: "6 profitable flips ready to analyze", href: "#calculator" },
  primaryButton = { text: "Start flipping", href: "#contact" },
  secondaryButton = { text: "How it works", href: "#how-it-works" },
  onOpenAuth,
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

        {/* Benefit subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-[#9aa1ae] max-w-2xl leading-relaxed"
        >
          Only buy what sells. Real sold prices, fees taken out, flaws priced in.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={onOpenAuth}
            className="btn-primary h-12 px-6 rounded-xl text-base font-semibold flex items-center gap-2 shadow-lg shadow-[#4f7dff]/25 cursor-pointer"
          >
            {primaryButton.text}
            <ArrowRight className="size-4" />
          </button>
          <a
            href={secondaryButton.href}
            className="btn-secondary h-12 px-6 rounded-xl text-base font-medium flex items-center gap-2"
          >
            {secondaryButton.text}
          </a>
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
                <div className="flex size-9 items-center justify-center rounded-lg bg-[#4f7dff] text-white shadow-md shadow-[#4f7dff]/30">
                  <Search strokeWidth={2.5} className="size-5" />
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

              {/* Deal Specs & Profit (Clean, no green box overlay) */}
              <div className="md:col-span-7 flex flex-col justify-center text-left space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4f7dff] bg-[#111a33] px-2.5 py-1 rounded-md border border-[#4f7dff]/30">
                    High ROI Deal
                  </span>
                  <span className="text-xs text-[#9aa1ae]">Market: Exclusive eBay Sold Comps</span>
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

                {/* Clean profit display without green box overlay */}
                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#9aa1ae]">Net Profit (After Fees & Shipping)</p>
                    <p className="text-3xl font-extrabold text-[#10b981] mt-0.5">
                      +${countProfit} profit
                    </p>
                  </div>
                  <div className="text-right hidden sm:block">
                    <span className="text-xs text-[#10b981] font-bold bg-[#10b981]/15 px-2.5 py-1 rounded-md border border-[#10b981]/20">
                      +116% ROI
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3D Moving Product Carousel (`CardCylinder`) under the hero */}
        <div className="mt-16 w-full relative">
          <div className="mb-6 flex flex-col items-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4f7dff] bg-[#111a33] px-3 py-1 rounded-full border border-[#4f7dff]/30">
              Live Secondhand Comps
            </span>
            <p className="mt-2 text-sm text-[#9aa1ae]">
              Every deal ranked by how fast it sells and how much you keep.
            </p>
          </div>
          <CardCylinder
            items={CAROUSEL_ITEMS}
            count={14}
            duration={50}
            speedOnScroll={true}
            cardClassName="rounded-2xl bg-[#0c0d11] border border-white/10 shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}