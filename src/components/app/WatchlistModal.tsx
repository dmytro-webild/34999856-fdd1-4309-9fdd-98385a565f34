import { motion, AnimatePresence } from "motion/react";
import { X, Bookmark, Trash2, ArrowUpRight } from "lucide-react";

export interface WatchlistItem {
  id: number;
  title: string;
  buyPrice?: number;
  sellPrice?: number;
  profit?: number;
  image?: string;
}

interface WatchlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  watchlistItems: WatchlistItem[];
  onRemoveItem: (id: number) => void;
}

export default function WatchlistModal({
  isOpen,
  onClose,
  watchlistItems,
  onRemoveItem,
}: WatchlistModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative w-full max-w-lg rounded-2xl bg-[#0c0d11] border border-white/10 p-6 shadow-2xl z-10 overflow-hidden text-left"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-[#9aa1ae] hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="size-5" />
            </button>

            <div className="space-y-1 mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Bookmark className="size-5 text-[#4f7dff]" />
                <span>Saved Watchlist ({watchlistItems.length})</span>
              </h2>
              <p className="text-xs text-[#9aa1ae]">
                Monitored eBay deals saved for quick access and price updates.
              </p>
            </div>

            {watchlistItems.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#9aa1ae] space-y-2">
                <Bookmark className="size-10 text-[#5d6470] mx-auto opacity-50" />
                <p className="font-semibold text-white">Your watchlist is empty</p>
                <p>Click the bookmark icon on any item in "For You" or "Browse" to save it here.</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {watchlistItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-[#13151b] border border-white/5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image || "photo://Nike Dunk Low Panda sneakers product shot"}
                        alt={item.title}
                        className="size-12 object-cover rounded-lg bg-[#060709] shrink-0 border border-white/5"
                      />
                      <div className="min-w-0 text-left">
                        <p className="text-xs font-bold text-white truncate">{item.title}</p>
                        <p className="text-[10px] text-[#9aa1ae]">
                          Buy ${item.buyPrice} → Sells ${item.sellPrice}
                        </p>
                        <span className="text-xs font-extrabold text-[#10b981]">
                          +${item.profit ? item.profit.toFixed(2) : "56.40"} Net Profit
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={`https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(item.title)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 text-[#4f7dff] hover:bg-[#111a33] rounded-lg transition-colors"
                        title="View on eBay"
                      >
                        <ArrowUpRight className="size-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="p-2 text-[#9aa1ae] hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}