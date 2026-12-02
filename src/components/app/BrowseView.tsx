import { useState } from "react";
import { Search, Grid, ArrowUpRight, ShieldCheck } from "lucide-react";
import Tilt3DCard from "@/components/ui/Tilt3DCard";

const ALL_BROWSE_ITEMS = [
  { id: 201, title: 'Nike Dunk Low "Panda"', category: "Sneakers", price: "$48", soldComp: "$118", profit: "+$56.40", roi: "+117%", img: "photo://Nike Dunk Low Panda sneakers product shot" },
  { id: 202, title: "Carhartt Detroit Jacket", category: "Vintage", price: "$95", soldComp: "$165", profit: "+$41.20", roi: "+43%", img: "photo://Carhartt Detroit workwear jacket product shot" },
  { id: 203, title: "Vintage Levi's 501 Jeans", category: "Vintage", price: "$25", soldComp: "$78", profit: "+$38.50", roi: "+154%", img: "photo://vintage Levis 501s denim jeans product shot" },
  { id: 204, title: "Nintendo Switch OLED", category: "Electronics", price: "$180", soldComp: "$285", profit: "+$75.00", roi: "+41%", img: "photo://Nintendo Switch OLED gaming console product shot" },
  { id: 205, title: "AirPods Pro Gen 2", category: "Electronics", price: "$65", soldComp: "$140", profit: "+$54.10", roi: "+83%", img: "photo://AirPods Pro wireless earbuds product shot" },
  { id: 206, title: "PSA 10 Charizard Slab", category: "Trading Cards", price: "$120", soldComp: "$310", profit: "+$148.00", roi: "+123%", img: "photo://PSA graded Pokemon Charizard trading card slab product shot" },
  { id: 207, title: "Canon AE-1 Camera", category: "Cameras", price: "$45", soldComp: "$130", profit: "+$68.00", roi: "+151%", img: "photo://Canon AE-1 vintage 35mm film camera product shot" },
  { id: 208, title: "Supreme Box Logo Hoodie", category: "Streetwear", price: "$140", soldComp: "$280", profit: "+$102.90", roi: "+73%", img: "photo://Supreme box logo hoodie streetwear product shot" },
  { id: 209, title: "Herman Miller Aeron Chair", category: "Furniture", price: "$250", soldComp: "$620", profit: "+$287.85", roi: "+115%", img: "photo://Herman Miller Aeron office chair product shot" },
];

export default function BrowseView() {
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");

  const categories = ["All", "Sneakers", "Vintage", "Electronics", "Trading Cards", "Cameras", "Streetwear", "Furniture"];

  const filtered = ALL_BROWSE_ITEMS.filter((item) => {
    const matchesCat = selectedCat === "All" || item.category === selectedCat;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-8 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Grid className="size-4 text-[#4f7dff]" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#4f7dff]">
              eBay Marketplace Comps
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Browse Live eBay Deals
          </h1>
          <p className="text-xs sm:text-sm text-[#9aa1ae] mt-0.5">
            Explore verified completed sales and profitable flips across all eBay categories.
          </p>
        </div>

        <span className="text-xs font-semibold text-[#93b1ff] bg-[#111a33] px-3 py-1 rounded-full border border-[#4f7dff]/30 self-start sm:self-auto">
          1,420+ Live eBay Deals Active
        </span>
      </div>

      {/* Filter & Search Bar Row */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-[#9aa1ae]" />
          <input
            type="text"
            placeholder="Search eBay items by keyword or brand..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 pl-11 pr-4 rounded-xl bg-[#0c0d11] border border-white/10 text-white placeholder-[#5d6470] text-sm focus:outline-none focus:border-[#4f7dff]"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                selectedCat === cat
                  ? "bg-[#4f7dff] text-white shadow"
                  : "bg-[#0c0d11] text-[#9aa1ae] border border-white/10 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Cards Grid with 3D Tilt */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <Tilt3DCard key={item.id} maxTilt={10} glowColor="green" depth={12} className="rounded-2xl">
            <div className="rounded-2xl bg-[#0c0d11] border border-white/10 p-4 shadow-xl hover:border-[#10b981]/40 transition-all flex flex-col justify-between group h-full">
              <div className="space-y-3">
                <div className="relative aspect-video rounded-xl bg-[#13151b] overflow-hidden border border-white/5">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 right-2.5 bg-[#10b981]/90 text-white text-[10px] font-extrabold px-2 py-0.5 rounded backdrop-blur-md">
                    {item.roi} ROI
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-[#93b1ff] uppercase">{item.category}</span>
                  <h3 className="text-base font-bold text-white truncate">{item.title}</h3>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div className="bg-[#13151b] p-2 rounded-lg border border-white/5">
                    <span className="text-[9px] text-[#9aa1ae] block uppercase">Buy</span>
                    <span className="text-xs font-bold text-white">{item.price}</span>
                  </div>
                  <div className="bg-[#13151b] p-2 rounded-lg border border-white/5">
                    <span className="text-[9px] text-[#9aa1ae] block uppercase">eBay Comp</span>
                    <span className="text-xs font-bold text-white">{item.soldComp}</span>
                  </div>
                  <div className="bg-[#10b981]/15 border border-[#10b981]/30 p-2 rounded-lg">
                    <span className="text-[9px] text-[#10b981] font-semibold block uppercase">Profit</span>
                    <span className="text-xs font-extrabold text-[#10b981]">{item.profit}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[#9aa1ae] text-[11px] flex items-center gap-1">
                  <ShieldCheck className="size-3.5 text-[#10b981]" /> Verified eBay comp
                </span>
                <a
                  href={`https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(item.title)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#4f7dff] font-bold flex items-center gap-1 hover:underline"
                >
                  <span>Details</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          </Tilt3DCard>
        ))}
      </div>
    </div>
  );
}