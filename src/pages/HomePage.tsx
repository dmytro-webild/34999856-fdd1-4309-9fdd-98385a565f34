import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import AboutCompareLists from "@/components/sections/about/AboutCompareLists";
import PricingHairlineCards from "@/components/sections/pricing/PricingHairlineCards";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import SocialProofWordmarkGrid from "@/components/sections/social-proof/SocialProofWordmarkGrid";
import FaqCardGrid from "@/components/sections/faq/FaqCardGrid";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { BarChart2, Grid, Layers, Package, Radio, ShieldCheck, ShoppingBag, Tag, TrendingUp, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StrandField

      />

      <LoaderStrandRing
        brand="FINDR"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroBadgeCentered" data-webild-section-id="HeroBadgeCentered-1" data-section="hero">
        <HeroBadgeCentered
          introDelay={1.4}
          badge={{
            label: "NEW",
            text: "6 profitable flips ready to analyze",
            href: "#about"
          }}
          title="Find the flips that make money."
          description="Real sold prices, fees taken out, flaws priced in. Your best picks, ranked."
          primaryButton={{
            text: "Start flipping",
            href: "#contact"
          }}
          secondaryButton={{
            text: "How it works",
            href: "#about"
          }}
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/gym-composition-with-sport-elements_23-2147915651.jpg",
              imageAlt: "sneakers with apple and phone"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/bottom-shoes-isolated-black-background_169016-52853.jpg",
              imageAlt: "soles of work boots"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/arrangement-finances-elements-with-empty-smartphone_23-2148793741.jpg",
              imageAlt: "piggy bank and coins on desk"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/graphic-hand-with-city-background_1134-296.jpg",
              imageAlt: "hand holding graph over city"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-office-desk-with-growth-chart-hands_23-2148780613.jpg",
              imageAlt: "hands pointing at growth charts"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/birth-rate-fertility-concept_23-2148760994.jpg",
              imageAlt: "paper bar graph on teal"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-strained-delivery-woman-with-curly-hair-wearing-blue-polo-shirt-cap-with-boxes-looking-surprised-isolated-green-background_141793-20241.jpg",
              imageAlt: "Young over strained delivery woman with curly hair wearing blue polo shirt and cap with boxes looking surprised over isolated green background"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/lovely-woman-packing-things_23-2147758676.jpg",
              imageAlt: "Lovely woman packing things"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutCompareLists" data-webild-section-id="AboutCompareLists-1" data-section="about">
        <AboutCompareLists
          tag="Resale Intelligence"
          title="Built for active resellers."
          titleMuted="Net profit over asking prices."
          otherTitle="Manual flipping"
          otherItems={[
            "Relying on inflated listing prices",
            "Calculating marketplace fees by hand",
            "Ignoring hidden shipping and damage costs",
            "Guessing profit margins before buying",
            "Tracking inventory across endless spreadsheets"
          ]}
          brandName="FINDR"
          brandIcon={TrendingUp}
          items={[
            "Real completed sales data instantly",
            "Automatic fee and shipping deductions",
            "Flaw damage subtracted before purchase",
            "Instant net profit calculations",
            "Automated sales and profit tracking"
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingHairlineCards" data-webild-section-id="PricingHairlineCards-1" data-section="pricing">
        <PricingHairlineCards
          tag="Flexible plans"
          title="Know your net profit"
          titleMuted="before buying items."
          primaryButton={{
            text: "Start flipping",
            href: "#contact"
          }}
          items={[
            {
              title: "Starter",
              price: "$19",
              unit: "per month",
              description: "Essential market comps and net profit calculations for weekend flippers.",
              features: [
                "Real completed sales comps",
                "Net profit margin breakdown",
                "Up to 50 saved listings",
                "Basic flaw damage estimates",
                "Email support"
              ]
            },
            {
              title: "Pro",
              price: "$49",
              unit: "per month",
              description: "Full resale intelligence with real-time alerts and complete fee deductions.",
              features: [
                "Everything in Starter",
                "Unlimited market comp searches",
                "Instant underpriced item alerts",
                "Automated platform fee calculation",
                "Inventory revenue tracker",
                "Priority support"
              ]
            },
            {
              title: "Power",
              price: "$99",
              unit: "per month",
              description: "Advanced analytics and bulk tracking for high-volume full-time flippers.",
              features: [
                "Everything in Pro",
                "Multi-category market trends",
                "Bulk inventory profit tracking",
                "Advanced damage cost modeling",
                "Custom watchlist filters",
                "Dedicated support"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Success Stories"
          title="Trusted by high-volume"
          titleMuted="flippers."
          secondaryButton={{
            text: "View plans",
            href: "#pricing"
          }}
          testimonials={[
            {
              quote: "FINDR automatically factors in marketplace fees and shipping costs so I stopped buying items with thin margins.",
              name: "Nathan Henderson",
              role: "Vintage Clothing Flipper",
              company: "VintageVault",
              icon: Tag
            },
            {
              quote: "Comparing real completed sales instead of asking prices saved me from overpaying on rare video game consoles.",
              name: "Hannah Kelly",
              role: "Sneaker Reseller",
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
              quote: "Tracking profits across 142 flips was seamless. FINDR helps me spot true market comps in seconds.",
              name: "Holly Shaw",
              role: "Collectibles Dealer",
              company: "RetroLook",
              icon: BarChart2
            }
          ]}
          labels={{
            previous: "Previous",
            next: "Next"
          }}
        />
      </div>

      <div id="logos" data-webild-section="SocialProofWordmarkGrid" data-webild-section-id="SocialProofWordmarkGrid-1" data-section="logos">
        <SocialProofWordmarkGrid
          title="Cross-platform market comps"
          items={[
            {
              name: "eBay",
              icon: ShoppingBag
            },
            {
              name: "StockX",
              icon: TrendingUp
            },
            {
              name: "Grailed",
              icon: Tag
            },
            {
              name: "GOAT",
              icon: Zap
            },
            {
              name: "Depop",
              icon: Layers
            },
            {
              name: "Poshmark",
              icon: Package
            },
            {
              name: "Mercari",
              icon: Grid
            },
            {
              name: "Whatnot",
              icon: Radio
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
              description: " our calculator automatically deducts platform seller fees, estimated shipping rates, and condition flaw penalties before displaying your true ROI."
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
              title: "Can I browse items before creating an account?",
              description: "Visitors can look around the feed, but saving items to watchlists, running deep analysis, and tracking flips requires signing up."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Start evaluating flips"
          titleMuted="with net profit data today."
          labels={{
            firstName: "First name",
            lastName: "Last name",
            email: "Email address",
            company: "Flipping niche",
            message: "What items do you flip?"
          }}
          placeholders={{
            firstName: "Nathan",
            lastName: "Henderson",
            email: "support@findr.app",
            company: "Sneakers & Apparel",
            message: "Tell us your main resale categories."
          }}
          primaryButton={{
            text: "Create account"
          }}
          note="Free trial included. No credit card required to get started."
          successText="Account created! Check your email to start evaluating flips."
          imageSrc="https://img.b2bpic.net/free-photo/courier-doing-jobs-logistics_23-2149229177.jpg"
          imageAlt="Courier doing jobs logistics"
          sendingText="Creating account..."
          errorText="Could not create account, please try again"
        />
      </div>
    </>
  );
}
