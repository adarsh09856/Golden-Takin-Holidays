import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TopContactBar } from "@/components/TopContactBar";
import { PromoPopupModal, PromoBadgeTrigger } from "@/components/PromoPopupModal";
import { CurrencyProvider } from "@/lib/currency";
import { Toaster } from "@/components/ui/sonner";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { AiAssistant } from "@/components/AiAssistant";
import { MobileStickyBar } from "@/components/MobileStickyBar";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-8xl font-display text-[#B98B3C]">404</h1>
        <h2 className="mt-4 text-xl font-display">The path is lost in the mist</h2>
        <p className="mt-2 text-sm text-muted-foreground">Even the prayer flags can't find this page.</p>
        <Link to="/" className="btn-pill-primary mt-6">
          Return to Golden Takin Home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const message = error instanceof Error ? error.message : String(error ?? "");
  const isChunkError =
    /dynamically imported module|Importing a module script|Loading chunk|Failed to load|ENOENT/i.test(message);

  useEffect(() => {
    if (!isChunkError || typeof window === "undefined") return;
    const key = "gth_chunk_reload";
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      window.location.reload();
    }
  }, [isChunkError]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-display">Something went off the trail</h1>
        <p className="mt-2 text-sm text-muted-foreground">Please try again or return to the main journeys page.</p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => {
              if (isChunkError && typeof window !== "undefined") {
                sessionStorage.removeItem("gth_chunk_reload");
                window.location.reload();
                return;
              }
              router.invalidate();
              reset();
            }}
            className="btn-pill-primary"
          >
            Try again
          </button>
          <a href="/" className="btn-pill-secondary">
            Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Golden Takin Holidays — Explore Bhutan, Nepal, Tibet & India (NE)" },
      {
        name: "description",
        content:
          "Department of Tourism licensed Inbound Tour Operator in Thimphu, Bhutan. Crafting tailor-made Himalayan cultural tours, university field excursions, corporate MICE retreats, and romantic honeymoon escapes.",
      },
      { property: "og:title", content: "Golden Takin Holidays — Journeys That Stay With You" },
      { name: "twitter:title", content: "Golden Takin Holidays — Journeys That Stay With You" },
      {
        property: "og:description",
        content:
          "Explore Bhutan, Nepal, Tibet, and India (NE) with Golden Takin Holidays. Official 24/7 WhatsApp: +91-8514889385. Special UK Promo Code: WSUKSU26.",
      },
      {
        name: "twitter:description",
        content:
          "Explore Bhutan, Nepal, Tibet, and India (NE) with Golden Takin Holidays. Official 24/7 WhatsApp: +91-8514889385. Special UK Promo Code: WSUKSU26.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Inter:wght@300;400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          "name": "Golden Takin Holidays",
          "url": "https://www.goldentakinholidays.bt",
          "logo": "https://www.goldentakinholidays.bt/favicon.ico",
          "telephone": "+975-1797-0050",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Norzin Lam, Post Box 1024",
            "addressLocality": "Thimphu",
            "addressCountry": "BT"
          },
          "description": "Department of Tourism licensed Inbound Tour Operator headquartered in Thimphu, Bhutan, crafting tailor-made journeys across Bhutan, Nepal, Tibet and India (NE)."
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const openPromo = () => {
    window.dispatchEvent(new CustomEvent("gth:open-promo"));
  };

  return (
    <QueryClientProvider client={queryClient}>
      <CurrencyProvider>
        {/* Global Clean Navigation (Single Row, 72px) */}
        <Navbar onOpenPromo={openPromo} />

        {/* Main Content Area */}
        <main className="min-h-screen pb-20 sm:pb-0">
          <Outlet />
        </main>

        {/* Global Footer with All 6 Inboxes & Regional Desks */}
        <Footer onOpenPromo={openPromo} />

        {/* Promotional Flyer Popup Modal (Auto-opens on first visit, or when triggered) */}
        <PromoPopupModal />

        {/* Floating Quick Triggers */}
        <WhatsAppFab />
        <AiAssistant />
        <MobileStickyBar />
        <Toaster position="top-right" richColors />
      </CurrencyProvider>
    </QueryClientProvider>
  );
}
