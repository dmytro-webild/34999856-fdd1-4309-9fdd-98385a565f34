import { motion, AnimatePresence } from "motion/react";
import { X, Bell, Zap, ShieldCheck } from "lucide-react";

interface MessagesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ALERTS = [
  {
    id: 1,
    title: "High-ROI Deal Triggered",
    body: "Nike Dunk Low Panda size 10.5 listed on eBay at $48 ($118 comp avg).",
    time: "10 mins ago",
    type: "deal",
    unread: true,
  },
  {
    id: 2,
    title: "Live eBay API Quota Renewed",
    body: "Your daily comp scan quota has been refreshed. 20 scans available.",
    time: "2 hours ago",
    type: "system",
    unread: true,
  },
  {
    id: 3,
    title: "Portfolio Net Profit Milestone",
    body: "Congrats Levi! You surpassed $4,800 total portfolio net profit.",
    time: "Yesterday",
    type: "milestone",
    unread: false,
  },
];

export default function MessagesModal({ isOpen, onClose }: MessagesModalProps) {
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
                <Bell className="size-5 text-[#4f7dff]" />
                <span>Alerts & Messages</span>
              </h2>
              <p className="text-xs text-[#9aa1ae]">
                Automated eBay deal alerts and system notifications.
              </p>
            </div>

            <div className="space-y-3">
              {ALERTS.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-xl border transition-colors ${
                    alert.unread
                      ? "bg-[#111a33]/60 border-[#4f7dff]/40"
                      : "bg-[#13151b] border-white/5"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {alert.type === "deal" && <Zap className="size-3.5 text-amber-400" />}
                        {alert.type === "system" && <ShieldCheck className="size-3.5 text-[#4f7dff]" />}
                        <h3 className="text-xs font-bold text-white">{alert.title}</h3>
                      </div>
                      <p className="text-xs text-[#9aa1ae] leading-relaxed">{alert.body}</p>
                    </div>
                    <span className="text-[10px] text-[#5d6470] shrink-0">{alert.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}