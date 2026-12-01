import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Upload, PlusCircle, ArrowRight, CheckCircle2 } from "lucide-react";

interface SellModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function SellModal({ isOpen, onClose, onSuccess }: SellModalProps) {
  const [title, setTitle] = useState("");
  const [askingPrice, setAskingPrice] = useState("");
  const [buyPrice, setBuyPrice] = useState("");
  const [category, setCategory] = useState("Sneakers");
  const [posted, setPosted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPosted(true);
    setTimeout(() => {
      setPosted(false);
      setTitle("");
      setAskingPrice("");
      setBuyPrice("");
      if (onSuccess) onSuccess();
      onClose();
    }, 1200);
  };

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
            className="relative w-full max-w-lg rounded-2xl bg-[#0c0d11] border border-white/10 p-6 sm:p-8 shadow-2xl z-10 overflow-hidden text-left"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-[#9aa1ae] hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="size-5" />
            </button>

            <div className="space-y-2 mb-6">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#4f7dff]">
                Cross-List & Post Item
              </span>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <PlusCircle className="size-5 text-[#4f7dff]" />
                <span>List an Item for Resale</span>
              </h2>
              <p className="text-xs text-[#9aa1ae]">
                Post directly to FINDR community feed & generate auto-comps on eBay.
              </p>
            </div>

            {posted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                <CheckCircle2 className="size-12 text-[#10b981] animate-bounce" />
                <h3 className="text-lg font-bold text-white">Item Posted Successfully!</h3>
                <p className="text-xs text-[#9aa1ae]">Live comps calculated and added to feed.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#9aa1ae] mb-1">
                    Item Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Nike Dunk Low Panda (Size 10.5)"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-[#13151b] border border-white/10 text-white placeholder-[#5d6470] text-sm focus:outline-none focus:border-[#4f7dff]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#9aa1ae] mb-1">
                      Buy Price ($)
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="48.00"
                      value={buyPrice}
                      onChange={(e) => setBuyPrice(e.target.value)}
                      className="w-full h-11 px-4 rounded-xl bg-[#13151b] border border-white/10 text-white placeholder-[#5d6470] text-sm focus:outline-none focus:border-[#4f7dff]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#9aa1ae] mb-1">
                      Asking Sale Price ($)
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="118.00"
                      value={askingPrice}
                      onChange={(e) => setAskingPrice(e.target.value)}
                      className="w-full h-11 px-4 rounded-xl bg-[#13151b] border border-white/10 text-white placeholder-[#5d6470] text-sm focus:outline-none focus:border-[#4f7dff]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#9aa1ae] mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-[#13151b] border border-white/10 text-white text-sm focus:outline-none focus:border-[#4f7dff]"
                  >
                    <option value="Sneakers">Sneakers & Footwear</option>
                    <option value="Apparel">Vintage Apparel & Workwear</option>
                    <option value="Electronics">Electronics & Gaming</option>
                    <option value="Cards">Trading Cards & Collectibles</option>
                    <option value="Cameras">Cameras & Audio</option>
                  </select>
                </div>

                {/* Upload Photo Box */}
                <div className="p-4 rounded-xl border border-dashed border-white/20 bg-[#13151b] text-center space-y-1">
                  <Upload className="size-6 text-[#9aa1ae] mx-auto" />
                  <p className="text-xs font-semibold text-white">Upload Resale Listing Photo</p>
                  <p className="text-[10px] text-[#5d6470]">PNG or JPG up to 10MB</p>
                </div>

                <button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-[#4f7dff] hover:bg-[#6d93ff] text-white font-bold text-sm shadow-lg shadow-[#4f7dff]/25 transition-colors flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <span>Publish & Compare Comps</span>
                  <ArrowRight className="size-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}