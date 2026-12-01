import { useState } from "react";
import { User, LogOut, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { AppTab } from "./AppSidebar";

interface AccountViewProps {
  onNavigateTab: (tab: AppTab) => void;
  userEmail?: string;
}

export default function AccountView({ onNavigateTab, userEmail = "levi@findr.app" }: AccountViewProps) {
  const navigate = useNavigate();
  const [name, setName] = useState("Levi Miller");
  const [savedMsg, setSavedMsg] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2000);
  };

  return (
    <div className="space-y-8 text-left max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Account Settings</h1>
          <p className="text-xs sm:text-sm text-[#9aa1ae] mt-1">
            Manage your reseller profile, eBay API keys, and subscription plan.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="h-9 px-3 rounded-lg bg-[#13151b] border border-white/10 hover:bg-white/5 text-xs text-[#9aa1ae] hover:text-white flex items-center gap-1.5 cursor-pointer"
        >
          <LogOut className="size-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Subscription Status Card */}
      <div className="rounded-2xl bg-gradient-to-r from-[#111a33] via-[#0c0d11] to-[#13151b] border border-[#4f7dff]/40 p-6 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-[#10b981] bg-[#10b981]/15 px-2.5 py-0.5 rounded border border-[#10b981]/30">
              ACTIVE SUBSCRIPTION
            </span>
            <span className="text-xs font-bold text-white">PRO PLAN ($29.99/mo)</span>
          </div>
          <p className="text-xs text-[#9aa1ae]">
            Unlimited eBay comp scans, WebSocket live speed & community deal alerts active.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigateTab("pricing")}
          className="btn-primary h-10 px-4 rounded-xl text-xs font-bold shrink-0 cursor-pointer"
        >
          Manage / Upgrade Plan
        </button>
      </div>

      {/* Profile Form */}
      <div className="rounded-2xl bg-[#0c0d11] border border-white/10 p-6 sm:p-8 space-y-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <User className="size-5 text-[#4f7dff]" />
          <span>Reseller Profile</span>
        </h2>

        <form onSubmit={handleSave} className="space-y-4 max-w-lg">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#9aa1ae] mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-11 px-4 rounded-xl bg-[#13151b] border border-white/10 text-white text-sm focus:outline-none focus:border-[#4f7dff]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#9aa1ae] mb-1">
              Email Address
            </label>
            <input
              type="email"
              disabled
              value={userEmail}
              className="w-full h-11 px-4 rounded-xl bg-[#13151b]/50 border border-white/5 text-[#9aa1ae] text-sm cursor-not-allowed"
            />
          </div>

          <div className="pt-2 flex items-center gap-3">
            <button
              type="submit"
              className="h-11 px-6 rounded-xl bg-[#4f7dff] hover:bg-[#6d93ff] text-white font-bold text-xs sm:text-sm shadow-md cursor-pointer"
            >
              Save Profile Changes
            </button>
            {savedMsg && (
              <span className="text-xs text-[#10b981] font-bold flex items-center gap-1">
                <CheckCircle2 className="size-4" /> Saved!
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}