import { motion } from "motion/react";
import { Search, Calculator, TrendingUp, CheckCircle } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: Search,
    title: "Find Underpriced Listings",
    description: "FINDR constantly scans eBay's 1.9+ billion active and completed sold listings in real-time for items priced significantly below market sales comps.",
    highlight: "Comps based on actual sold history",
  },
  {
    number: "02",
    icon: Calculator,
    title: "Deduct Fees & Flaw Damage",
    description: "Our algorithm automatically deducts platform marketplace seller fees (13.25%), shipping rates, and flaw damage before you make an offer.",
    highlight: "Net profit calculated automatically",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Flip & Watch Portfolio Grow",
    description: "Buy with confidence knowing your true profit margin upfront. Log completed flips to watch your cumulative portfolio profits climb.",
    highlight: "Real-time ROI & revenue tracking",
  },
];

export default function HowItWorksSteps() {
  return (
    <section id="how-it-works" className="py-[var(--section-space)] relative bg-[#060709] border-b border-white/5">
      <div className="mx-auto w-[var(--container)] flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="bg-[#111a33] text-[#93b1ff] border border-[#4f7dff]/30 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            3-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            How FINDR protects your margins
          </h2>
          <p className="text-[#9aa1ae] text-lg max-w-xl">
            Never guess whether a flip is profitable. Evaluate listings in seconds with automated comp analysis.
          </p>
        </motion.div>

        {/* 3 Steps Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative bg-[#0c0d11] p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-[#4f7dff]/40 transition-all text-left flex flex-col justify-between group shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="size-12 rounded-xl bg-[#111a33] border border-[#4f7dff]/30 flex items-center justify-center text-[#4f7dff] group-hover:bg-[#4f7dff] group-hover:text-white transition-colors">
                      <Icon className="size-6" />
                    </div>
                    <span className="text-3xl font-extrabold text-white/20 group-hover:text-[#4f7dff]/40 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-[#9aa1ae] text-sm leading-relaxed mb-6">{step.description}</p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-semibold text-[#10b981]">
                  <CheckCircle className="size-4 shrink-0 text-[#10b981]" />
                  <span>{step.highlight}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
