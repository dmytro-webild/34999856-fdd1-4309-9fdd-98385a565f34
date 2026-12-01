import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import AuthModal from "@/components/ui/AuthModal";
import { Search } from "lucide-react";

export default function Layout() {
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signup" | "login">("signup");
  const location = useLocation();

  const isAppRoute = location.pathname === "/app";

  const handleOpenAuth = (mode: "signup" | "login" = "signup") => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  if (isAppRoute) {
    return <Outlet />;
  }

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="FINDR"
          logoIcon={Search}
          navItems={[
            {
              name: "How it works",
              href: "#how-it-works"
            },
            {
              name: "Buy what sells",
              href: "#buy-sells"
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
            text: "Start flipping"
          }}
          secondaryButton={{
            text: "Log in"
          }}
          onOpenAuth={handleOpenAuth}
        />
      </header>

      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet context={{ onOpenAuth: handleOpenAuth }} />
      </main>

      <footer data-webild-section="Footer" data-section="footer">
        <FooterQuietColumns
          brand="FINDR"
          brandIcon={Search}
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
                  label: "Buy what sells",
                  href: "#buy-sells"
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

      {/* Sign-in / Create Account Modal */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultMode={authMode}
      />
    </div>
  );
}