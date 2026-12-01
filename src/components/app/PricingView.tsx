import { useState } from "react";
import { Check, Zap, Shield, Sparkles, HelpCircle, ArrowRight } from "lucide-react";

interface PricingViewProps {
  onSelectPlan?: (planName: string) => void;
}

export default function PricingView({ onSelectPlan }: PricingViewProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [selectedTier, setSelectedTier] = useState<string>("Pro");

  const isAnnual = billingCycle === "annual";

  const tiers = [
    {
      name: "Essential",
      priceMonthly: 14.99,
      priceAnnual: 11.99,
      tagline: "For part-time flippers starting out",
      popular: false,
      badge: "50 SCANS/MO",
      features: [
        "Standard eBay sold comps data",
        "50 item scans per month",
        "Basic flaw estimator (-15% stains)",
        "Portfolio profit logger (up to 20 sales)",
        "Community activity feed access",
        "Email support",
      ],
      cta: "Start Essential",
    },
    {
      name: "Pro",
      priceMonthly: 29.99,
      priceAnnual: 23.99,
      tagline: "For serious flippers building real monthly income",
      popular: true,
      badge: "MOST POPULAR",
      features: [
        "Unlimited live eBay comp scans",
        "Zero-delay WebSocket API integration",
        "Complete flaw pricing algorithm (holes, stains, screens)",
        "Automated high-profit deal alerts",
        "Unlimited portfolio sales logging & growth charts",
        "Priority community feed & deal scanner",
        "Priority email & chat support",
      ],
      cta: "Start 7-Day Free Trial",
    },
    {
      name: "Elite",
      priceMonthly: 49.99,
      priceAnnual: 39.99,
      tagline: "For high-volume resellers & flipping teams",
      popular: false,
      badge: "MAX POWER",
      features: [
        "Everything in Pro Tier",
        "Instant eBay auto-buy trigger webhooks",
        "Full API access & CSV export tools",
        "Multi-seat reseller team support (5 users)",
        "1-on-1 monthly reseller strategy call",
        "Dedicated VIP reseller support line",
      ],
      cta: "Get Elite Access",
    },
  ];

  const handleChoose = (planName: string) => {
    setSelectedTier(planName);
    if (onSelectPlan) onSelectPlan(planName);
  };

  return (
    <div className="space-y-10 text-left max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#4f7dff] bg-[#111a33] px-3.5 py-1 rounded-full border border-[#4f7dff]/30">
          Transparent Reseller Pricing
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Choose the plan that powers your profit
        </h1>
        <p className="text-xs sm:text-sm text-[#9aa1ae] max-w-xl mx-auto">
          Every tier includes direct eBay completed sales integration, fee deductions, and net profit calculations.
        </p>

        {/* Monthly / Annual Toggle */}
        <div className="pt-4 flex items-center justify-center gap-3">
          <span className={`text-xs font-bold ${!isAnnual ? "text-white" : "text-[#9aa1ae]"}`}>
            Monthly Billing
          </span>

          <button
            type="button"
            onClick={() => setBillingCycle(isAnnual ? "monthly" : "annual")}
            className="w-12 h-6 bg-[#13151b] border border-white/10 rounded-full p-1 cursor-pointer transition-colors relative"
          >
            <div
              className={`size-4 rounded-full bg-[#4f7dff] shadow-md transition-transform ${
                isAnnual ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>

          <span className={`text-xs font-bold flex items-center gap-1.5 ${isAnnual ? "text-white" : "text-[#9aa1ae]"}`}>
            Annual Billing
            <span className="text-[10px] font-extrabold text-[#10b981] bg-[#10b981]/15 px-2 py-0.5 rounded border border-[#10b981]/30">
              SAVE 20%
            </span>
          </span>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {tiers.map((tier) => {
          const price = isAnnual ? tier.priceAnnual : tier.priceMonthly;
          const isSelected = selectedTier === tier.name;

          return (
            <div
              key={tier.name}
              className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative ${
                tier.popular
                  ? "bg-gradient-to-b from-[#111a33] via-[#0c0d11] to-[#0c0d11] border-2 border-[#4f7dff] shadow-2xl shadow-[#4f7dff]/20 scale-102"
                  : "bg-[#0c0d11] border border-white/10 hover:border-white/20 shadow-xl"
              }`}
            >
              {/* Top Badge */}
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#4f7dff] text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles className="size-3 fill-white" />
                  {tier.badge}
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                    {!tier.popular && (
                      <span className="text-[10px] font-bold text-[#9aa1ae] bg-[#13151b] px-2 py-0.5 rounded border border-white/5">
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#9aa1ae] mt-1 min-h-[32px]">{tier.tagline}</p>
                </div>

                {/* Price Display */}
                <div className="pb-4 border-b border-white/10">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white tracking-tight">
                      ${price.toFixed(2)}
                    </span>
                    <span className="text-xs text-[#9aa1ae]">/month</span>
                  </div>
                  {isAnnual && (
                    <span className="text-[10px] text-[#10b981] font-semibold mt-1 block">
                      Billed annually (${(price * 12).toFixed(2)}/yr)
                    </span>
                  )}
                </div>

                {/* Features List */}
                <ul className="space-y-3">
                  {tier.features.map((feat, i) => (
                    <li key={i} className="text-xs text-[#9aa1ae] flex items-start gap-2.5">
                      <div className="size-4 rounded-full bg-[#10b981]/15 text-[#10b981] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="size-2.5 stroke-[3]" />
                      </div>
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <div className="pt-6 mt-6 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => handleChoose(tier.name)}
                  className={`w-full h-11 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    tier.popular
                      ? "bg-gradient-to-r from-[#4f7dff] via-[#6d93ff] to-[#3d63f0] hover:brightness-110 text-white shadow-lg shadow-[#4f7dff]/30"
                      : "bg-[#13151b] border border-white/10 hover:bg-[#1a1d25] text-white"
                  }`}
                >
                  <span>{isSelected ? `Current Plan (${tier.name})` : tier.cta}</span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust & Guarantee Section */}
      <div className="rounded-2xl bg-[#0c0d11] border border-white/10 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center sm:text-left">
        <div className="flex items-start gap-3">
          <div className="size-10 rounded-xl bg-[#111a33] text-[#4f7dff] flex items-center justify-center shrink-0">
            <Shield className="size-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">Cancel Anytime</h4>
            <p className="text-[11px] text-[#9aa1ae] mt-0.5">
              No long-term commitments. Pause or upgrade with one click.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="size-10 rounded-xl bg-[#10b981]/15 text-[#10b981] flex items-center justify-center shrink-0">
            <Zap className="size-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">Instant API Activation</h4>
            <p className="text-[11px] text-[#9aa1ae] mt-0.5">
              Access live eBay comps immediately upon signing up.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="size-10 rounded-xl bg-[#13151b] text-amber-400 flex items-center justify-center shrink-0">
            <HelpCircle className="size-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">Reseller Support</h4>
            <p className="text-[11px] text-[#9aa1ae] mt-0.5">
              Dedicated support team active 7 days a week.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}