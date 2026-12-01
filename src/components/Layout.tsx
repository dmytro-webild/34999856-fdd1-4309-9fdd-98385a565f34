import { Outlet } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import { TrendingUp } from "lucide-react";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="FINDR"
          logoIcon={TrendingUp}
          navItems={[
            {
              name: "How it works",
              href: "#how-it-works"
            },
            {
              name: "Profit Calculator",
              href: "#calculator"
            },
            {
              name: "Flaws Priced In",
              href: "#flaws"
            },
            {
              name: "Portfolio",
              href: "#portfolio"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Start flipping",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterQuietColumns
          brand="FINDR"
          brandIcon={TrendingUp}
          description="Resale intelligence software for flippers. Find underpriced listings, compare completed sales data, and track your profit."
          columns={[
            {
              title: "Platform",
              items: [
                {
                  label: "Dashboard",
                  href: "#hero"
                },
                {
                  label: "How it works",
                  href: "#how-it-works"
                },
                {
                  label: "Pricing",
                  href: "#pricing"
                },
                {
                  label: "Reviews",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Resources",
              items: [
                {
                  label: "Supported markets",
                  href: "#logos"
                },
                {
                  label: "FAQ",
                  href: "#faq"
                },
                {
                  label: "Contact",
                  href: "#contact"
                },
                {
                  label: "Support",
                  href: "mailto:support@findr.app"
                }
              ]
            },
            {
              title: "Legal",
              items: [
                {
                  label: "Terms of Service",
                  href: "#"
                },
                {
                  label: "Privacy Policy",
                  href: "#"
                },
                {
                  label: "Fee Disclaimer",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 FINDR Technologies. All rights reserved."
        />
      </footer>
    </div>
  );
}
