import { motion } from "motion/react";
import { CheckCircle2, Sparkles, ArrowRight } from "lucide-react";

export default function PricingEarlyAccess() {
  return (
    <section id="pricing" className="py-[var(--section-space)] relative bg-[#060709] border-b border-white/5 overflow-hidden">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[500px] bg-[#4f7dff]/15 blur-3xl rounded-full" />

      <div className="mx-auto w-[var(--container)] flex flex-col items-center text-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="bg-[#111a33] text-[#93b1ff] border border-[#4f7dff]/30 text-xs font-semibold px-3.5 py-1 rounded-full uppercase tracking-wider">
            Early Access Offer
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Free while in early access
          </h2>
          <p className="text-[#9aa1ae] text-base sm:text-lg max-w-xl">
            Join beta users evaluation listings across 5 resale platforms with zero subscription cost.
          </p>
        </motion.div>

        {/* Pricing Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 w-full max-w-2xl bg-[#0c0d11] rounded-2xl border border-[#4f7dff]/40 p-8 sm:p-10 shadow-2xl backdrop-blur-xl relative"
        >
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#4f7dff] to-[#10b981] text-white text-xs font-bold px-4 py-1 rounded-full shadow-md flex items-center gap-1.5 uppercase tracking-wider">
            <Sparkles className="size-3.5" />
            100% Free Beta Access
          </div>

          <div className="flex flex-col items-center text-center space-y-4">
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-5xl sm:text-6xl font-extrabold text-white font-mono">$0</span>
              <span className="text-lg text-[#9aa1ae] font-medium">/ month</span>
            </div>
            <p className="text-sm text-[#9aa1ae] max-w-md">
              Full access to comp engine, fee calculators, flaw detectors, and portfolio tracking. No credit card required.
            </p>
          </div>

          {/* Included Features */}
          <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {[
              "Real completed sales comps",
              "13.25% fee & shipping calculator",
              "Flaw damage deduction modeling",
              "5 supported platforms (eBay, Depop, etc)",
              "Portfolio net profit tracker",
              "Priority early access updates",
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-sm text-white">
                <CheckCircle2 className="size-4 shrink-0 text-[#10b981]" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Button */}
          <div className="mt-8 pt-6">
            <a
              href="#contact"
              className="btn-secondary w-full h-12 rounded-xl text-base font-semibold flex items-center justify-center gap-2"
            >
              Get early access
              <ArrowRight className="size-4" />
            </a>
            <p className="text-xs text-[#5d6470] mt-3">Free to start. No credit card required.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
