import { useState } from "react";
import { motion } from "motion/react";
import { AlertTriangle } from "lucide-react";

const FLAW_CARDS = [
  {
    id: "carhartt",
    title: "Carhartt Work Jacket",
    askingPrice: "$65.00",
    image: "photo://Carhartt work jacket product shot",
    flawName: "Unnatural hole",
    flawPenalty: "-15%",
    flawDeduction: "-$9.75",
    adjustedValue: "$55.25",
    targetBuy: "$32.00",
    netProfit: "+$23.25",
    roi: "+72%",
    description: "Sleeve tear near cuff lowers raw market comp by 15%. Target buy adjusted downward.",
  },
  {
    id: "levis",
    title: "Vintage Levi's 501s",
    askingPrice: "$45.00",
    image: "photo://vintage Levis 501s jeans product shot",
    flawName: "Set-in stain",
    flawPenalty: "-15%",
    flawDeduction: "-$6.75",
    adjustedValue: "$38.25",
    targetBuy: "$18.00",
    netProfit: "+$20.25",
    roi: "+112%",
    description: "Knee discoloration requires stain treatment. FINDR adjusts expected sale price automatically.",
  },
  {
    id: "switch",
    title: "Nintendo Switch OLED",
    askingPrice: "$210.00",
    image: "photo://Nintendo Switch OLED console product shot",
    flawName: "Cracked screen glass",
    flawPenalty: "-35%",
    flawDeduction: "-$73.50",
    adjustedValue: "$136.50",
    targetBuy: "$75.00",
    netProfit: "+$61.50",
    roi: "+82%",
    description: "Screen crack impacts comp value heavily. High-margin flip only at low buy price.",
  },
];

export default function FlawsPricedIn() {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="flaws" className="py-[var(--section-space)] relative bg-[#060709] border-b border-white/5">
      <div className="mx-auto w-[var(--container)] flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="bg-[#111a33] text-[#93b1ff] border border-[#4f7dff]/30 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            Condition Intelligence
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Flaws priced in.
          </h2>
          <p className="text-[#9aa1ae] text-base sm:text-lg max-w-xl">
            Never overpay for damaged or worn inventory. Hover or tap cards to reveal real flaw deductions before buying.
          </p>
        </motion.div>

        {/* 3 Flip Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
          {FLAW_CARDS.map((card, idx) => {
            const isFlipped = flipped[card.id];
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="h-[400px] w-full [perspective:1000px] cursor-pointer"
                onClick={() => toggleFlip(card.id)}
                onMouseEnter={() => setFlipped((prev) => ({ ...prev, [card.id]: true }))}
                onMouseLeave={() => setFlipped((prev) => ({ ...prev, [card.id]: false }))}
              >
                <div
                  className={`relative w-full h-full rounded-2xl transition-all duration-500 [transform-style:preserve-3d] ${
                    isFlipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                  {/* FRONT side */}
                  <div className="absolute inset-0 w-full h-full rounded-2xl bg-[#0c0d11] border border-white/10 p-6 flex flex-col justify-between [backface-visibility:hidden] shadow-xl">
                    <div className="relative overflow-hidden rounded-xl bg-[#13151b] h-48 border border-white/5">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover rounded-xl"
                      />
                      <span className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-md border border-white/10">
                        Asking: {card.askingPrice}
                      </span>
                    </div>

                    <div className="text-left space-y-2 mt-4">
                      <h3 className="text-lg font-bold text-white">{card.title}</h3>
                      <div className="flex items-center justify-between text-xs text-[#9aa1ae] bg-[#13151b] p-2.5 rounded-lg border border-white/5">
                        <span className="flex items-center gap-1.5 text-amber-400 font-medium">
                          <AlertTriangle className="size-3.5" />
                          Flaw: {card.flawName}
                        </span>
                        <span className="text-[#4f7dff] font-bold">Tap to flip &rarr;</span>
                      </div>
                    </div>
                  </div>

                  {/* BACK side */}
                  <div className="absolute inset-0 w-full h-full rounded-2xl bg-[#0c0d11] border border-[#4f7dff]/40 p-6 flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden] shadow-2xl text-left bg-gradient-to-b from-[#0c0d11] via-[#111624] to-[#0c0d11]">
                    <div>
                      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#9aa1ae]">Flaw Analysis</span>
                        <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-bold px-2.5 py-0.5 rounded-md">
                          {card.flawPenalty} Penalty
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-white">{card.title}</h3>
                      <p className="text-xs text-[#9aa1ae] mt-1 leading-relaxed">{card.description}</p>

                      <div className="mt-4 space-y-2 text-xs font-mono bg-[#13151b] p-3 rounded-xl border border-white/5">
                        <div className="flex justify-between text-white">
                          <span className="font-sans text-[#9aa1ae]">Asking Price:</span>
                          <span>{card.askingPrice}</span>
                        </div>
                        <div className="flex justify-between text-amber-400">
                          <span className="font-sans text-[#9aa1ae]">Flaw Penalty:</span>
                          <span>{card.flawDeduction}</span>
                        </div>
                        <div className="flex justify-between text-white font-bold border-t border-white/10 pt-1.5">
                          <span className="font-sans text-[#9aa1ae]">Real Adjusted Value:</span>
                          <span>{card.adjustedValue}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#10b981]/10 border border-[#10b981]/30 p-3 rounded-xl flex items-center justify-between">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-[#10b981]">Target Buy Price: {card.targetBuy}</p>
                        <p className="text-lg font-extrabold text-[#10b981]">{card.netProfit} Profit</p>
                      </div>
                      <span className="text-xs font-bold text-[#10b981] bg-[#10b981]/20 px-2 py-1 rounded">
                        {card.roi} ROI
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
