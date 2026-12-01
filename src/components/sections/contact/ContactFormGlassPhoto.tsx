import { useId, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";
import { ArrowRight, ShieldCheck } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactFormGlassPhotoProps = {
  title?: string;
  titleMuted?: string;
  primaryButton?: { text: string };
  note?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

const ContactFormGlassPhoto = ({
  title = "Start evaluating flips",
  titleMuted = "with net profit data today.",
  primaryButton = { text: "Get early access" },
  note = "Free to start. No credit card required.",
  successText = "Welcome to early access! Check your inbox for your dashboard setup link.",
  sendingText = "Requesting early access...",
  errorText = "Could not register email, please try again.",
  imageSrc = "https://img.b2bpic.net/free-photo/flat-lay-woman-style-accessories-red-knitted-sweater-checkered-shirt-denim-jeans-black-leather-boots-hat-autumn-fashion-trend-view-from-vintage-photo-camera-traveler-outfit_285396-5116.jpg",
  imageAlt = "Flat lay of woman style and accessories, red knitted sweater, checkered shirt, denim jeans, black leather boots, hat, au",
  className,
}: ContactFormGlassPhotoProps) => {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const form = useSiteForm(() => formRef.current?.reset());

  return (
    <section id="contact" aria-label="Sign Up" className={cn("relative py-[var(--section-space)] text-foreground bg-[#060709]", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <TwoToneSweepTitle
            title={title}
            muted={titleMuted}
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-bold text-center"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 items-center max-w-5xl mx-auto">
          {/* Sign Up Form (Email Only) */}
          <AppearOnScroll variant="fade" className="h-full">
            <form
              ref={formRef}
              onSubmit={form.onSubmit}
              className="bg-[#0c0d11] rounded-2xl border border-white/10 flex h-full flex-col justify-between gap-6 p-6 sm:p-8 shadow-2xl backdrop-blur-xl"
            >
              {form.honeypot}

              <div className="space-y-4">
                <span className="bg-[#111a33] text-[#93b1ff] border border-[#4f7dff]/30 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                  Limited Early Access
                </span>

                <h3 className="text-2xl font-bold text-white">Get instant access to FINDR</h3>

                <p className="text-sm text-[#9aa1ae] leading-relaxed">
                  Enter your email to receive early access instructions, market comp algorithms, and net profit calculators.
                </p>

                <div className="flex flex-col gap-2 pt-2">
                  <label htmlFor={`${id}-email`} className="text-xs font-semibold text-white uppercase tracking-wider">
                    Your Email Address
                  </label>
                  <input
                    id={`${id}-email`}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="reseller@example.com"
                    className="bg-[#13151b] border border-white/10 h-12 w-full rounded-xl px-4 text-white outline-none placeholder:text-[#5d6470] focus:border-[#4f7dff] focus:ring-1 focus:ring-[#4f7dff] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  className="btn-secondary inline-flex h-12 w-full items-center justify-center px-6 rounded-xl text-base font-semibold"
                >
                  {form.sending ? sendingText : form.failed ? errorText : primaryButton.text}
                  <ArrowRight className="size-4 ml-2" />
                </button>

                <p aria-live="polite" className="text-center text-xs text-[#9aa1ae]">
                  {form.sent ? (
                    <span className="text-[#10b981] font-bold">{successText}</span>
                  ) : (
                    <span className="flex items-center justify-center gap-1 text-[#9aa1ae]">
                      <ShieldCheck className="size-3.5 text-[#10b981]" />
                      {note}
                    </span>
                  )}
                </p>
              </div>
            </form>
          </AppearOnScroll>

          {/* Resale Item Image */}
          <AppearOnScroll variant="fade" delay={0.08} className="h-full">
            <div className="relative aspect-[4/3] h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0c0d11] p-3 shadow-xl">
              <Media
                src={imageSrc}
                alt={imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-xl object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/10 text-left">
                <p className="text-xs text-[#10b981] font-bold uppercase tracking-wider">High ROI Resale Category</p>
                <p className="text-sm font-semibold text-white mt-0.5">Collectibles, Trading Cards & Vintage Tech</p>
              </div>
            </div>
          </AppearOnScroll>
        </div>
      </div>
    </section>
  );
};

export default ContactFormGlassPhoto;
