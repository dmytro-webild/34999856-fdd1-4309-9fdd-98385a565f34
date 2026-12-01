import { motion } from "motion/react";
import { CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PricingEarlyAccess() {
  const navigate = useNavigate();

  const tiers = [
    {
      name: "Essential",
      price: "$14.99",
      period: "/mo",
      description: "For part-time flippers & hobbyists",
      popular: false,
      badge: "STARTING TIER",
      features: [
        "Standard eBay sold comps data",
        "50 item scans per month",
        "Basic flaw estimator (-15% stains)",
        "Portfolio profit tracker (20 sales)",
        "Community activity feed access",
      ],
      buttonText: "Get Essential",
    },
    {
      name: "Pro",
      price: "$29.99",
      period: "/mo",
      description: "For serious resellers building real monthly income",
      popular: true,
      badge: "MOST POPULAR",
      features: [
        "Unlimited live eBay comp scans",
        "Zero-delay WebSocket comp engine",
        "Complete flaw algorithm (holes, stains, screens)",
        "Automated high-profit deal alerts",
        "Unlimited portfolio sales logging & charts",
        "Priority community deal scanner",
      ],
      buttonText: "Start 7-Day Free Trial",
    },
    {
      name: "Elite",
      price: "$49.99",
      period: "/mo",
      description: "For high-volume resellers & flipping teams",
      popular: false,
      badge: "MAX POWER",
      features: [
        "Everything in Pro Tier",
        "Instant eBay auto-buy trigger webhooks",
        "Full API access & CSV export tools",
        "Multi-seat reseller team support (5 users)",
        "1-on-1 monthly reseller strategy call",
      ],
      buttonText: "Get Elite Access",
    },
  ];

  return (
    <section id="pricing" className="py-[var(--section-space)] relative bg-[#060709] border-b border-white/5 overflow-hidden text-left">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] bg-[#4f7dff]/10 blur-3xl rounded-full" />

      <div className="mx-auto w-[var(--container)] flex flex-col items-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center gap-3"
        >
          <span className="bg-[#111a33] text-[#93b1ff] border border-[#4f7dff]/30 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider">
            Flexible Reseller Plans
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Plans built for every level of reseller
          </h2>
          <p className="text-[#9aa1ae] text-base sm:text-lg max-w-xl">
            From your first sneaker flip to a full-time reselling operation.
          </p>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="mt-12 w-full grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-2xl p-7 flex flex-col justify-between relative transition-all duration-300 ${
                tier.popular
                  ? "bg-gradient-to-b from-[#111a33] via-[#0c0d11] to-[#0c0d11] border-2 border-[#4f7dff] shadow-2xl shadow-[#4f7dff]/20 scale-102"
                  : "bg-[#0c0d11] border border-white/10 hover:border-white/20 shadow-xl"
              }`}
            >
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
                  <p className="text-xs text-[#9aa1ae] mt-1 min-h-[32px]">{tier.description}</p>
                </div>

                <div className="pb-4 border-b border-white/10">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white tracking-tight">{tier.price}</span>
                    <span className="text-xs text-[#9aa1ae]">{tier.period}</span>
                  </div>
                </div>

                <ul className="space-y-3">
                  {tier.features.map((feat, i) => (
                    <li key={i} className="text-xs text-[#9aa1ae] flex items-start gap-2.5">
                      <CheckCircle2 className="size-4 text-[#10b981] shrink-0 mt-0.5" />
                      <span className="leading-snug text-white">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => navigate("/app")}
                  className={`w-full h-11 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    tier.popular
                      ? "bg-gradient-to-r from-[#4f7dff] via-[#6d93ff] to-[#3d63f0] hover:brightness-110 text-white shadow-lg shadow-[#4f7dff]/30"
                      : "bg-[#13151b] border border-white/10 hover:bg-[#1a1d25] text-white"
                  }`}
                >
                  <span>{tier.buttonText}</span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}