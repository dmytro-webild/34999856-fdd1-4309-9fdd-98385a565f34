import { useOutletContext } from "react-router-dom";
import HeroResale from "@/components/sections/hero/HeroResale";
import SocialProofWordmarkGrid from "@/components/sections/social-proof/SocialProofWordmarkGrid";
import HowItWorksSteps from "@/components/sections/about/HowItWorksSteps";
import BuyWhatSells from "@/components/sections/about/BuyWhatSells";
import ProfitCalculator from "@/components/sections/calculator/ProfitCalculator";
import FlawsPricedIn from "@/components/sections/flaws/FlawsPricedIn";
import WatchProfitGrow from "@/components/sections/portfolio/WatchProfitGrow";
import PricingEarlyAccess from "@/components/sections/pricing/PricingEarlyAccess";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import FaqCardGrid from "@/components/sections/faq/FaqCardGrid";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { BarChart2, ShieldCheck, Tag, TrendingUp } from "lucide-react";

interface OutletContextType {
  onOpenAuth?: (mode?: "signup" | "login") => void;
}

export default function HomePage() {
  const context = useOutletContext<OutletContextType>();

  return (
    <>
      <LoaderStrandRing
        brand="FINDR"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroResale" data-webild-section-id="HeroResale-1" data-section="hero">
        <HeroResale
          badge={{
            label: "EARLY ACCESS",
            text: "6 profitable flips ready to analyze",
            href: "#calculator"
          }}
          primaryButton={{
            text: "Start flipping",
            href: "#contact"
          }}
          secondaryButton={{
            text: "How it works",
            href: "#how-it-works"
          }}
          onOpenAuth={() => context?.onOpenAuth?.("signup")}
        />
      </div>

      <div id="logos" data-webild-section="SocialProofWordmarkGrid" data-webild-section-id="SocialProofWordmarkGrid-1" data-section="logos">
        <SocialProofWordmarkGrid
          title="Market intelligence powered exclusively by eBay marketplace data"
        />
      </div>

      <div id="how-it-works" data-webild-section="HowItWorksSteps" data-webild-section-id="HowItWorksSteps-1" data-section="how-it-works">
        <HowItWorksSteps />
      </div>

      <div id="buy-sells" data-webild-section="BuyWhatSells" data-webild-section-id="BuyWhatSells-1" data-section="buy-sells">
        <BuyWhatSells />
      </div>

      <div id="calculator" data-webild-section="ProfitCalculator" data-webild-section-id="ProfitCalculator-1" data-section="calculator">
        <ProfitCalculator />
      </div>

      <div id="flaws" data-webild-section="FlawsPricedIn" data-webild-section-id="FlawsPricedIn-1" data-section="flaws">
        <FlawsPricedIn />
      </div>

      <div id="portfolio" data-webild-section="WatchProfitGrow" data-webild-section-id="WatchProfitGrow-1" data-section="portfolio">
        <WatchProfitGrow />
      </div>

      <div id="pricing" data-webild-section="PricingEarlyAccess" data-webild-section-id="PricingEarlyAccess-1" data-section="pricing">
        <PricingEarlyAccess />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Success Stories"
          title="Trusted by high-volume"
          titleMuted="flippers."
          secondaryButton={{
            text: "Get early access",
            href: "#pricing"
          }}
          testimonials={[
            {
              quote: "FINDR automatically factors in marketplace fees and shipping costs so I stopped buying items with thin margins.",
              name: "Nathan Henderson",
              role: "Vintage Apparel Reseller",
              company: "VintageVault",
              icon: Tag
            },
            {
              quote: "Comparing real completed sales instead of asking prices saved me from overpaying on rare video game consoles.",
              name: "Hannah Kelly",
              role: "Sneaker & Electronics Flipper",
              company: "KicksCo",
              icon: TrendingUp
            },
            {
              quote: "The flaw damage calculation gives me accurate profit estimates before I place a bid or make an offer.",
              name: "Ryan Carter",
              role: "Electronics Flipper",
              company: "GadgetPros",
              icon: ShieldCheck
            },
            {
              quote: "Tracking profits across 42 flips was seamless. FINDR helps me spot true market comps in seconds.",
              name: "Holly Shaw",
              role: "Collectibles & Card Dealer",
              company: "RetroLook",
              icon: BarChart2
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCardGrid" data-webild-section-id="FaqCardGrid-1" data-section="faq">
        <FaqCardGrid
          tag="HELP CENTER"
          title="Frequently asked"
          titleMuted="questions."
          items={[
            {
              title: "Does FINDR use asking prices or real sales data?",
              description: "FINDR compares listings exclusively against completed, verified sales data, never active or unverified asking prices."
            },
            {
              title: "How are marketplace fees and flaw damage calculated?",
              description: "Our calculator automatically deducts platform seller fees (13.25%), estimated shipping rates, and condition flaw penalties before displaying your true ROI."
            },
            {
              title: "Can I filter listings by specific sizes?",
              description: "Yes. Account setup lets you save exact shoe, top, and waist sizes so your feed highlights items matching your criteria."
            },
            {
              title: "Which secondhand categories are covered?",
              description: "FINDR tracks sneakers, vintage clothing, workwear, video games, consumer electronics, trading cards, cameras, LEGO, and sunglasses."
            },
            {
              title: "How does sales tracking work after a flip?",
              description: "Log your completed sale price in FINDR to record net margin, update your total metrics, and watch your portfolio profit grow."
            },
            {
              title: "Is FINDR free during early access?",
              description: "Yes. During early access beta, all market comps, flaw calculation algorithms, and portfolio tracking tools are 100% free with no credit card required."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Start evaluating flips"
          titleMuted="with net profit data today."
          primaryButton={{
            text: "Get early access"
          }}
          note="Free to start. No credit card required."
          successText="Welcome to early access! Check your email for your access link."
          imageSrc="https://img.b2bpic.net/free-photo/female-artist-promoting-her-finished-rustic-artwork-her-online-channel-audience_482257-122855.jpg"
          imageAlt="Female artist promoting her finished rustic artwork for her online channel audience"
          sendingText="Requesting early access..."
          errorText="Could not register email, please try again."
        />
      </div>
    </>
  );
}