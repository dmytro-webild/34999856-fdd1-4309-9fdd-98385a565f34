import { BarChart3, PieChart } from "lucide-react";

export default function ResaleAnalysisView() {
  const categoryStats = [
    { name: "Sneakers & Footwear", avgRoi: "+112%", sellSpeed: "3.8 days", volume: "High", fee: "13.25%", color: "#10b981" },
    { name: "Vintage & Workwear Apparel", avgRoi: "+145%", sellSpeed: "5.2 days", volume: "Very High", fee: "13.25%", color: "#4f7dff" },
    { name: "Electronics & Gaming Consoles", avgRoi: "+55%", sellSpeed: "2.1 days", volume: "Ultra High", fee: "13.25%", color: "#93b1ff" },
    { name: "Trading Cards & Collectibles", avgRoi: "+180%", sellSpeed: "7.4 days", volume: "Moderate", fee: "13.25%", color: "#f5b03c" },
    { name: "Vintage Film Cameras & Lenses", avgRoi: "+130%", sellSpeed: "4.5 days", volume: "Moderate", fee: "13.25%", color: "#a855f7" },
  ];

  return (
    <div className="space-y-8 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="size-4 text-[#4f7dff]" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#4f7dff]">
              eBay Market Insights
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Resale Market Analysis
          </h1>
          <p className="text-xs sm:text-sm text-[#9aa1ae] mt-0.5">
            Category velocity, average profit margins, fee impacts & liquidity rankings.
          </p>
        </div>

        <span className="text-xs font-semibold text-[#10b981] bg-[#10b981]/15 px-3 py-1 rounded-full border border-[#10b981]/30 self-start sm:self-auto">
          Q4 Market Comp Feed Live
        </span>
      </div>

      {/* Overview Stat Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-[#0c0d11] border border-white/10 p-4 space-y-1.5">
          <span className="text-xs text-[#9aa1ae] block">Highest ROI Category</span>
          <p className="text-xl font-bold text-white">Trading Cards</p>
          <span className="text-xs font-bold text-[#10b981]">+180% Avg ROI</span>
        </div>

        <div className="rounded-xl bg-[#0c0d11] border border-white/10 p-4 space-y-1.5">
          <span className="text-xs text-[#9aa1ae] block">Fastest Turnover</span>
          <p className="text-xl font-bold text-white">Gaming Consoles</p>
          <span className="text-xs font-bold text-[#4f7dff]">2.1 days avg sell</span>
        </div>

        <div className="rounded-xl bg-[#0c0d11] border border-white/10 p-4 space-y-1.5">
          <span className="text-xs text-[#9aa1ae] block">Standard eBay Fee</span>
          <p className="text-xl font-bold text-white">13.25%</p>
          <span className="text-xs text-[#9aa1ae]">+ $0.30 fixed per order</span>
        </div>

        <div className="rounded-xl bg-[#0c0d11] border border-white/10 p-4 space-y-1.5">
          <span className="text-xs text-[#9aa1ae] block">Comps Accuracy</span>
          <p className="text-xl font-bold text-white">99.4%</p>
          <span className="text-xs font-bold text-[#10b981]">Verified completed sales</span>
        </div>
      </div>

      {/* Category Breakdown Table */}
      <div className="rounded-2xl bg-[#0c0d11] border border-white/10 p-6 shadow-2xl space-y-5">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <PieChart className="size-5 text-[#4f7dff]" />
          <span>Category Performance Metrics</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-[#9aa1ae]">
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Avg Net ROI</th>
                <th className="py-3 px-4">Turnover Speed</th>
                <th className="py-3 px-4">Market Volume</th>
                <th className="py-3 px-4">eBay Fee Deduction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs text-white">
              {categoryStats.map((cat, idx) => (
                <tr key={idx} className="hover:bg-[#13151b]/60 transition-colors">
                  <td className="py-3.5 px-4 font-bold flex items-center gap-2.5">
                    <span className="size-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                    {cat.name}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-[#10b981]">{cat.avgRoi}</td>
                  <td className="py-3.5 px-4">{cat.sellSpeed}</td>
                  <td className="py-3.5 px-4">
                    <span className="bg-[#111a33] text-[#93b1ff] px-2 py-0.5 rounded text-[11px]">
                      {cat.volume}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-[#9aa1ae]">{cat.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}