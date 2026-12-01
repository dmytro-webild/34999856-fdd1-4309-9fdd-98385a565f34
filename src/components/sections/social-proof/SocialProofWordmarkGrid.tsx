import { ShoppingBag, Layers, Tag as TagIcon, Grid, Package, Clock, type LucideIcon } from "lucide-react";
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
  { name: "eBay", icon: ShoppingBag },
  { name: "Depop", icon: Layers },
  { name: "Grailed", icon: TagIcon },
  { name: "Mercari", icon: Grid },
  { name: "Poshmark", icon: Package },
];

const SocialProofWordmarkGrid = ({
  title = "Sell smarter on the platforms you already use",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className
}: SocialProofWordmarkGridProps) => (
  <section aria-label={ariaLabel ?? "Supported Platforms"} className={cn("relative py-16 border-y border-white/5 bg-[#08090d]", className)}>
    <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-8 text-center">
      <div className="flex flex-col items-center gap-3">
        <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">{title}</h2>
        <span className="inline-flex items-center gap-1.5 bg-[#111a33] text-[#93b1ff] border border-[#4f7dff]/30 text-xs font-semibold px-3 py-1 rounded-full">
          <Clock className="size-3.5 text-[#4f7dff]" />
          More coming soon
        </span>
      </div>

      <ul className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 max-w-4xl">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <li key={`${i}-${item.name}`}>
              <AppearOnScroll variant="fade" delay={i * 0.08}>
                <div className="flex items-center gap-2.5 bg-[#0c0d11] px-4 py-2.5 rounded-xl border border-white/10 hover:border-[#4f7dff]/40 transition-all shadow-sm">
                  {Icon && <Icon aria-hidden="true" strokeWidth={2} className="size-5 text-[#4f7dff]" />}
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
