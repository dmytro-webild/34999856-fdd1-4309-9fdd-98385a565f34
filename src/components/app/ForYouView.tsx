import { useState } from "react";
import { Sparkles, Bookmark, ArrowUpRight } from "lucide-react";

export interface ForYouItem {
  id: number;
  title: string;
  category: string;
  buyPrice: number;
  sellPrice: number;
  profit: number;
  roi: string;
  speed: string;
  flaw: string;
  seller: string;
  image: string;
  reason: string;
}

interface ForYouViewProps {
  onAddToWatchlist?: (item: ForYouItem) => void;
}

const FOR_YOU_ITEMS = [
  {
    id: 101,
    title: 'Nike Dunk Low "Panda" (Size 10.5)',
    category: "Sneakers",
    buyPrice: 48,
    sellPrice: 118,
    profit: 56.4,
    roi: "+117%",
    speed: "4 days",
    flaw: "None (Brand New)",
    seller: "KicksEmpire (99.8%)",
    image: "photo://Nike Dunk Low Panda sneakers product shot",
    reason: "Matched your preference for High-Velocity Sneakers under $60",
  },
  {
    id: 102,
    title: "Carhartt Detroit Workwear Jacket (Large)",
    category: "Vintage Apparel",
    buyPrice: 95,
    sellPrice: 165,
    profit: 41.2,
    roi: "+43%",
    speed: "6 days",
    flaw: "Minor wear on cuffs (-5%)",
    seller: "VintageVault_US (100%)",
    image: "photo://Carhartt Detroit workwear jacket product shot",
    reason: "Trending search term with +35% volume increase on eBay",
  },
  {
    id: 103,
    title: "Nintendo Switch OLED (White Edition)",
    category: "Electronics / Gaming",
    buyPrice: 180,
    sellPrice: 285,
    profit: 75.0,
    roi: "+41%",
    speed: "2 days",
    flaw: "Original box missing (-10%)",
    seller: "TechFlipper99 (99.2%)",
    image: "photo://Nintendo Switch OLED gaming console product shot",
    reason: "Ranked #1 high liquidity console flip in your region",
  },
  {
    id: 104,
    title: "AirPods Pro Gen 2 (MagSafe)",
    category: "Electronics",
    buyPrice: 65,
    sellPrice: 140,
    profit: 54.1,
    roi: "+83%",
    speed: "3 days",
    flaw: "Tested, fully working (-0%)",
    seller: "iGadgetsDirect (99.6%)",
    image: "photo://AirPods Pro wireless earbuds product shot",
    reason: "Instant buyer match queue active",
  },
  {
    id: 105,
    title: "PSA 10 Charizard 1st Edition Slab",
    category: "Trading Cards",
    buyPrice: 120,
    sellPrice: 310,
    profit: 148.0,
    roi: "+123%",
    speed: "8 days",
    flaw: "Graded Gem Mint 10",
    seller: "CardVault_Pro (100%)",
    image: "photo://PSA graded Pokemon Charizard trading card slab product shot",
    reason: "High ROI collectible flip match",
  },
  {
    id: 106,
    title: "Canon AE-1 35mm Film Camera + 50mm Lens",
    category: "Cameras",
    buyPrice: 45,
    sellPrice: 130,
    profit: 68.0,
    roi: "+151%",
    speed: "5 days",
    flaw: "Light seal replaced (-0%)",
    seller: "AnalogCameraCo (99.4%)",
    image: "photo://Canon AE-1 vintage 35mm film camera product shot",
    reason: "Vintage camera demand surge",
  },
];

export default function ForYouView({ onAddToWatchlist }: ForYouViewProps) {
  const [filter, setFilter] = useState("All");
  const [savedIds, setSavedIds] = useState<number[]>([]);

  const handleSave = (item: ForYouItem) => {
    if (savedIds.includes(item.id)) {
      setSavedIds(savedIds.filter((id) => id !== item.id));
    } else {
      setSavedIds([...savedIds, item.id]);
      if (onAddToWatchlist) onAddToWatchlist(item);
    }
  };

  const categories = ["All", "Sneakers", "Vintage Apparel", "Electronics", "Trading Cards", "Cameras"];

  const filteredItems = filter === "All"
    ? FOR_YOU_ITEMS
    : FOR_YOU_ITEMS.filter((item) => item.category.includes(filter));

  return (
    <div className="space-y-8 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-[#4f7dff]" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#4f7dff]">
              Personalized Deal Recommendations
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Curated For You
          </h1>
          <p className="text-xs sm:text-sm text-[#9aa1ae] mt-0.5">
            AI algorithm matches underpriced eBay listings to your target profit margins.
          </p>
        </div>

        <span className="text-xs font-semibold text-[#10b981] bg-[#10b981]/15 px-3 py-1 rounded-full border border-[#10b981]/30 self-start sm:self-auto">
          6 High ROI Matches Ready
        </span>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              filter === cat
                ? "bg-[#4f7dff] text-white shadow-md shadow-[#4f7dff]/25"
                : "bg-[#0c0d11] text-[#9aa1ae] border border-white/10 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const isSaved = savedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="rounded-2xl bg-[#0c0d11] border border-white/10 p-5 shadow-xl hover:border-[#4f7dff]/40 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Product Image & Recommendation Badge */}
                <div className="relative aspect-video rounded-xl bg-[#13151b] border border-white/10 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => handleSave(item)}
                    title="Save to watchlist"
                    className={`absolute top-3 right-3 p-2 rounded-xl backdrop-blur-md transition-colors cursor-pointer ${
                      isSaved
                        ? "bg-[#4f7dff] text-white shadow-md"
                        : "bg-black/60 text-[#9aa1ae] hover:text-white"
                    }`}
                  >
                    <Bookmark className={`size-4 ${isSaved ? "fill-white" : ""}`} />
                  </button>
                  <span className="absolute bottom-3 left-3 bg-[#060709]/90 text-[10px] font-bold text-[#10b981] border border-[#10b981]/30 px-2 py-0.5 rounded backdrop-blur-md">
                    {item.roi} ROI
                  </span>
                </div>

                {/* Info */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#93b1ff]">
                    {item.category}
                  </span>
                  <h3 className="text-base font-bold text-white line-clamp-1">{item.title}</h3>
                  <p className="text-[11px] text-[#9aa1ae] leading-relaxed line-clamp-2">
                    💡 {item.reason}
                  </p>
                </div>

                {/* Price Matrix */}
                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div className="bg-[#13151b] p-2 rounded-lg border border-white/5">
                    <span className="text-[9px] text-[#9aa1ae] block uppercase">Buy</span>
                    <span className="text-xs font-bold text-white">${item.buyPrice}</span>
                  </div>
                  <div className="bg-[#13151b] p-2 rounded-lg border border-white/5">
                    <span className="text-[9px] text-[#9aa1ae] block uppercase">Sold Comps</span>
                    <span className="text-xs font-bold text-white">${item.sellPrice}</span>
                  </div>
                  <div className="bg-[#10b981]/15 border border-[#10b981]/30 p-2 rounded-lg">
                    <span className="text-[9px] text-[#10b981] font-semibold block uppercase">Net Profit</span>
                    <span className="text-xs font-extrabold text-[#10b981]">+${item.profit.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[#9aa1ae] text-[11px]">Seller: <strong className="text-white">{item.seller}</strong></span>
                <a
                  href={`https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(item.title)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#4f7dff] font-bold flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <span>View eBay</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}