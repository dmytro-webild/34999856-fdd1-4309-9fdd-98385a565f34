import { ShoppingBag, Database, ShieldCheck, Zap, Layers, CheckCircle2, type LucideIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Wordmark = { name: string; icon?: LucideIcon };

type SocialProofWordmarkGridProps = {
  title?: string;
  items?: Wordmark[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Wordmark[] = [
  { name: "eBay Sold Comps", icon: ShoppingBag },
  { name: "eBay Terapeak Analytics", icon: Database },
  { name: "eBay Authenticated", icon: ShieldCheck },
  { name: "eBay Vault Index", icon: Zap },
  { name: "eBay Motors & Fashion", icon: Layers },
];

const SocialProofWordmarkGrid = ({
  title = "Powered exclusively by eBay marketplace data & completed sales comps",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className
}: SocialProofWordmarkGridProps) => (
  <section aria-label={ariaLabel ?? "eBay Integrations"} className={cn("relative py-16 border-y border-white/5 bg-[#08090d]", className)}>
    <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-8 text-center">
      <div className="flex flex-col items-center gap-3">
        <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">{title}</h2>
        <span className="inline-flex items-center gap-1.5 bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/30 text-xs font-semibold px-3 py-1 rounded-full">
          <CheckCircle2 className="size-3.5 text-[#10b981]" />
          100% Exclusive eBay API Sync
        </span>
      </div>

      <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 max-w-5xl">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <li key={`${i}-${item.name}`}>
              <AppearOnScroll variant="fade" delay={i * 0.08}>
                <div className="flex items-center gap-2.5 bg-[#0c0d11] px-4 py-2.5 rounded-xl border border-white/10 hover:border-[#10b981]/40 transition-all shadow-sm">
                  {Icon && <Icon aria-hidden="true" strokeWidth={2} className="size-5 text-[#10b981]" />}
                  <p className="whitespace-nowrap text-base font-semibold text-white">{item.name}</p>
                </div>
              </AppearOnScroll>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default SocialProofWordmarkGrid;
