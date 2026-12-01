import { motion } from "motion/react";
import { TrendingUp, Clock, DollarSign, CheckCircle2 } from "lucide-react";

export default function BuyWhatSells() {
  return (
    <section className="relative py-20 bg-[#060709] border-t border-white/5 overflow-hidden">
      <div className="mx-auto w-[var(--container)] relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 bg-[#111a33] text-[#93b1ff] border border-[#4f7dff]/30 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            Inventory Velocity
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Turn inventory into cash, faster.
          </h2>
          <p className="mt-4 text-lg text-[#9aa1ae]">
            Only buy what sells. Every deal ranked by how fast it sells and how much you keep.
          </p>
        </div>

        {/* Highlight Banner featuring Nike Dunk Panda */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-2xl bg-[#0c0d11] border border-white/10 p-6 sm:p-8 shadow-2xl relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Product Card */}
            <div className="lg:col-span-5 bg-[#13151b] p-4 rounded-xl border border-white/10 flex flex-col sm:flex-row items-center gap-4">
              <img
                src="photo://Nike Dunk Low Panda sneakers product shot"
                alt="Nike Dunk Low Panda"
                className="size-32 object-cover rounded-lg bg-black/40 border border-white/5 shrink-0"
              />
              <div className="text-left space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#10b981] bg-[#10b981]/15 px-2 py-0.5 rounded border border-[#10b981]/30">
                  Top Ranked Flip
                </span>
                <h3 className="text-base font-bold text-white">Nike Dunk Low Panda</h3>
                <p className="text-xs text-[#9aa1ae]">Buy $48 → Sells $118</p>
                <div className="pt-1 flex items-center gap-2">
                  <span className="text-sm font-extrabold text-[#10b981]">+$56 Profit</span>
                  <span className="text-xs text-[#9aa1ae]">(116% ROI)</span>
                </div>
              </div>
            </div>

            {/* Explanation text */}
            <div className="lg:col-span-7 text-left space-y-3">
              <div className="flex items-center gap-2 text-[#4f7dff] font-semibold text-sm">
                <CheckCircle2 className="size-4" />
                <span>Smart Inventory Score: 98/100</span>
              </div>
              <h4 className="text-xl font-bold text-white">
                Know your profit before you pay.
              </h4>
              <p className="text-sm text-[#9aa1ae] leading-relaxed">
                FINDR prioritizes listings based on market demand, sell-through speed, and true net margin after fees and shipping. Stop holding stagnant inventory.
              </p>
            </div>
          </div>
        </motion.div>

        {/* 3 Stat Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Sell-through rate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl bg-[#0c0d11] border border-white/10 p-6 flex flex-col justify-between space-y-4 hover:border-[#4f7dff]/40 transition-colors group"
          >
            <div className="flex items-center justify-between">
              <div className="size-10 rounded-xl bg-[#111a33] text-[#4f7dff] flex items-center justify-center border border-[#4f7dff]/20">
                <TrendingUp className="size-5" />
              </div>
              <span className="text-xs text-[#10b981] font-semibold bg-[#10b981]/10 px-2 py-0.5 rounded">
                High Demand
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9aa1ae]">Sell-through rate</p>
              <h3 className="text-3xl font-extrabold text-white mt-1">84%</h3>
              <p className="text-xs text-[#9aa1ae] mt-2">
                Nike Dunk Low Panda maintains an 84% sell-through within 14 days across eBay & StockX.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Days to sell */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl bg-[#0c0d11] border border-white/10 p-6 flex flex-col justify-between space-y-4 hover:border-[#4f7dff]/40 transition-colors group"
          >
            <div className="flex items-center justify-between">
              <div className="size-10 rounded-xl bg-[#111a33] text-[#4f7dff] flex items-center justify-center border border-[#4f7dff]/20">
                <Clock className="size-5" />
              </div>
              <span className="text-xs text-[#4f7dff] font-semibold bg-[#111a33] px-2 py-0.5 rounded">
                Fast Turnaround
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9aa1ae]">Days to sell</p>
              <h3 className="text-3xl font-extrabold text-white mt-1">4.2 Days</h3>
              <p className="text-xs text-[#9aa1ae] mt-2">
                Average listing time from upload to payment confirmation on verified sales.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Profit per day */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-2xl bg-[#0c0d11] border border-white/10 p-6 flex flex-col justify-between space-y-4 hover:border-[#4f7dff]/40 transition-colors group"
          >
            <div className="flex items-center justify-between">
              <div className="size-10 rounded-xl bg-[#111a33] text-[#10b981] flex items-center justify-center border border-[#10b981]/20">
                <DollarSign className="size-5" />
              </div>
              <span className="text-xs text-[#10b981] font-semibold bg-[#10b981]/10 px-2 py-0.5 rounded">
                Optimal Margin
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9aa1ae]">Profit per day</p>
              <h3 className="text-3xl font-extrabold text-white mt-1">$13.33 / day</h3>
              <p className="text-xs text-[#9aa1ae] mt-2">
                $56 net profit realized over 4.2 days holding period maximizes capital turnover.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}