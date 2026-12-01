import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function ProfitCalculator() {
  const [buyPrice, setBuyPrice] = useState<number>(48);
  const [sellPrice, setSellPrice] = useState<number>(118);
  const [shippingCost, setShippingCost] = useState<number>(8.5);
  const [flawDeduction, setFlawDeduction] = useState<number>(0); // Flaw impact $ or %

  const feeRate = 0.1325; // 13.25% seller fee

  const feeAmount = useMemo(() => {
    return Math.round(sellPrice * feeRate * 100) / 100;
  }, [sellPrice]);

  const netProfit = useMemo(() => {
    const profit = sellPrice - buyPrice - feeAmount - shippingCost - flawDeduction;
    return Math.round(profit * 100) / 100;
  }, [sellPrice, buyPrice, feeAmount, shippingCost, flawDeduction]);

  const roiPercent = useMemo(() => {
    if (buyPrice <= 0) return 0;
    return Math.round((netProfit / buyPrice) * 100);
  }, [netProfit, buyPrice]);

  return (
    <section id="calculator" className="py-[var(--section-space)] relative bg-[#060709] border-b border-white/5 overflow-hidden">
      {/* Background glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] bg-[#4f7dff]/10 blur-3xl rounded-full" />

      <div className="mx-auto w-[var(--container)] flex flex-col items-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl flex flex-col items-center gap-3"
        >
          <span className="bg-[#111a33] text-[#93b1ff] border border-[#4f7dff]/30 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            Live Profit Simulator
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            See your real profit before you buy.
          </h2>
          <p className="text-[#9aa1ae] text-base sm:text-lg">
            Adjust asking and expected sale prices to calculate true take-home cash after marketplace fees, shipping, and flaws.
          </p>
        </motion.div>

        {/* Calculator Widget Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 w-full max-w-4xl bg-[#0c0d11] rounded-2xl border border-white/10 p-6 sm:p-10 shadow-2xl backdrop-blur-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Controls: Sliders */}
            <div className="lg:col-span-7 space-y-8 text-left">
              {/* Buy Price Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label htmlFor="buy-price-slider" className="text-sm font-semibold text-white flex items-center gap-2">
                    <span className="size-2 rounded-full bg-[#4f7dff]" />
                    Target Buy Price
                  </label>
                  <div className="bg-[#13151b] px-3 py-1 rounded-lg border border-white/10 font-mono text-lg font-bold text-white">
                    ${buyPrice}
                  </div>
                </div>
                <input
                  id="buy-price-slider"
                  aria-label="Target Buy Price"
                  type="range"
                  min={10}
                  max={300}
                  step={1}
                  value={buyPrice}
                  onChange={(e) => setBuyPrice(Number(e.target.value))}
                  className="w-full accent-[#4f7dff] cursor-pointer h-2 bg-[#13151b] rounded-lg appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#4f7dff] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-lg"
                />
                <div className="flex justify-between text-xs text-[#5d6470]">
                  <span>$10</span>
                  <span>$150</span>
                  <span>$300</span>
                </div>
              </div>

              {/* Sell Price Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label htmlFor="sell-price-slider" className="text-sm font-semibold text-white flex items-center gap-2">
                    <span className="size-2 rounded-full bg-[#10b981]" />
                    Est. Market Sell Price
                  </label>
                  <div className="bg-[#13151b] px-3 py-1 rounded-lg border border-white/10 font-mono text-lg font-bold text-[#10b981]">
                    ${sellPrice}
                  </div>
                </div>
                <input
                  id="sell-price-slider"
                  aria-label="Est. Market Sell Price"
                  type="range"
                  min={20}
                  max={500}
                  step={1}
                  value={sellPrice}
                  onChange={(e) => setSellPrice(Number(e.target.value))}
                  className="w-full accent-[#10b981] cursor-pointer h-2 bg-[#13151b] rounded-lg appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#10b981] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-lg"
                />
                <div className="flex justify-between text-xs text-[#5d6470]">
                  <span>$20</span>
                  <span>$250</span>
                  <span>$500</span>
                </div>
              </div>

              {/* Extra Deductions Toggle buttons */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <label htmlFor="shipping-cost-select" className="text-xs text-[#9aa1ae] block mb-1.5 font-medium">Shipping Cost</label>
                  <select
                    id="shipping-cost-select"
                    value={shippingCost}
                    onChange={(e) => setShippingCost(Number(e.target.value))}
                    className="w-full bg-[#13151b] border border-white/10 text-white rounded-xl px-3 py-2 text-sm focus:border-[#4f7dff] outline-none"
                  >
                    <option value={0}>Free / Buyer Pays ($0)</option>
                    <option value={5.5}>Light Package ($5.50)</option>
                    <option value={8.5}>Standard Shoes/Apparel ($8.50)</option>
                    <option value={14.0}>Heavy Item/Console ($14.00)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="flaw-deduction-select" className="text-xs text-[#9aa1ae] block mb-1.5 font-medium">Condition / Flaw Deduction</label>
                  <select
                    id="flaw-deduction-select"
                    value={flawDeduction}
                    onChange={(e) => setFlawDeduction(Number(e.target.value))}
                    className="w-full bg-[#13151b] border border-white/10 text-white rounded-xl px-3 py-2 text-sm focus:border-[#4f7dff] outline-none"
                  >
                    <option value={0}>None / Brand New ($0)</option>
                    <option value={Math.round(sellPrice * 0.1)}>Minor wear (-10%)</option>
                    <option value={Math.round(sellPrice * 0.15)}>Set-in stain / Hole (-15%)</option>
                    <option value={Math.round(sellPrice * 0.35)}>Cracked screen / Heavy (-35%)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Right Output: Breakdown & Big Green Net Profit Counter */}
            <div className="lg:col-span-5 bg-[#13151b] p-6 rounded-xl border border-white/10 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#9aa1ae]">Deductions Breakdown</span>
                  <span className="text-xs text-[#4f7dff] bg-[#111a33] px-2 py-0.5 rounded font-mono">13.25% Standard Fee</span>
                </div>

                <div className="space-y-3 mt-4 text-sm font-mono">
                  <div className="flex justify-between text-white">
                    <span className="text-[#9aa1ae] font-sans">Gross Sale Price:</span>
                    <span>${sellPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-red-400">
                    <span className="text-[#9aa1ae] font-sans">Buy Price:</span>
                    <span>-${buyPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-red-400">
                    <span className="text-[#9aa1ae] font-sans">Seller Fees (13.25%):</span>
                    <span>-${feeAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-red-400">
                    <span className="text-[#9aa1ae] font-sans">Shipping Cost:</span>
                    <span>-${shippingCost.toFixed(2)}</span>
                  </div>
                  {flawDeduction > 0 && (
                    <div className="flex justify-between text-amber-400">
                      <span className="text-[#9aa1ae] font-sans">Flaw Deduction:</span>
                      <span>-${flawDeduction.toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Big Green Rolling Net Profit Display */}
              <div className="bg-[#10b981]/10 border border-[#10b981]/30 p-5 rounded-xl text-center space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#10b981]">
                  Net Take-Home Profit
                </p>
                <div className="text-4xl font-extrabold text-[#10b981] font-mono tracking-tight">
                  {netProfit >= 0 ? `+$${netProfit.toFixed(2)}` : `-$${Math.abs(netProfit).toFixed(2)}`}
                </div>
                <div className="pt-2 flex items-center justify-center gap-2">
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${netProfit > 0 ? "bg-[#10b981]/20 text-[#10b981]" : "bg-red-500/20 text-red-400"}`}>
                    {roiPercent}% ROI
                  </span>
                  <span className="text-xs text-[#9aa1ae]">after all deductions</span>
                </div>
              </div>

              <a
                href="#contact"
                className="btn-primary w-full h-11 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
              >
                Start flipping with this margin
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
