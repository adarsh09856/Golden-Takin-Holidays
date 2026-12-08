import { Link, useRouterState } from "@tanstack/react-router";
import {
  Globe,
  Phone,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import emblem from "@/assets/takin-emblem.png";
import { CurrencySelector } from "@/components/CurrencySelector";
import { categories, destinations } from "@/lib/data";

export function Navbar({ onOpenPromo }: { onOpenPromo?: () => void }) {
  const { location } = useRouterState();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Mega-menu and popover states
  const [toursMenuOpen, setToursMenuOpen] = useState(false);
  const [destMenuOpen, setDestMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const toursRef = useRef<HTMLDivElement>(null);
  const destRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (toursRef.current && !toursRef.current.contains(e.target as Node)) {
        setToursMenuOpen(false);
      }
      if (destRef.current && !destRef.current.contains(e.target as Node)) {
        setDestMenuOpen(false);
      }
      if (contactRef.current && !contactRef.current.contains(e.target as Node)) {
        setContactOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setToursMenuOpen(false);
    setDestMenuOpen(false);
    setContactOpen(false);
  }, [location.pathname]);

  // Country groups for Destinations mega menu
  const destinationGroups = [
    {
      country: "Bhutan",
      places: [
        { name: "Paro", desc: "Taktsang & International Gateway" },
        { name: "Thimphu", desc: "Capital & Royal Heritage" },
        { name: "Punakha", desc: "Subtropical Valley & Golden Dzong" },
        { name: "Phobjikha", desc: "Glacial Valley & Crane Sanctuary" },
      ],
    },
    {
      country: "Nepal",
      places: [
        { name: "Kathmandu Valley", desc: "UNESCO World Heritage Square" },
        { name: "Pokhara", desc: "Phewa Lake & Annapurna Vista" },
      ],
    },
    {
      country: "Tibet",
      places: [
        { name: "Lhasa & Mt. Kailash", desc: "Potala Palace & Pilgrimage Route" },
      ],
    },
    {
      country: "India (North-East)",
      places: [
        { name: "Sikkim & Assam", desc: "Tea Valleys & Overland Gateway" },
      ],
    },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-[72px] transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? "bg-white/95 backdrop-blur-md border-b border-[rgba(20,32,27,0.10)] shadow-sm"
          : "bg-white/90 backdrop-blur-sm border-b border-[rgba(20,32,27,0.06)]"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6 sm:px-8">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <div className="h-10 w-10 overflow-hidden rounded-xl bg-[#FAF8F3] border border-[rgba(20,32,27,0.08)] p-1 transition-transform group-hover:scale-105">
            <img src={emblem} alt="Golden Takin Emblem" className="h-full w-full object-contain" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-normal tracking-tight text-[#14201B]">
              Golden Takin Holidays
            </div>
            <div className="text-[10px] tracking-[0.16em] uppercase text-[#5B6660]">
              Bhutan · Nepal · Tibet · India (NE)
            </div>
          </div>
        </Link>

        {/* Centre Nav (ONLY 5 Links) */}
        <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-[#14201B]">
          {/* 1. Tours & Journeys Mega Menu */}
          <div className="relative" ref={toursRef}>
            <button
              type="button"
              onClick={() => {
                setToursMenuOpen(!toursMenuOpen);
                setDestMenuOpen(false);
                setContactOpen(false);
              }}
              className={`flex items-center gap-1.5 py-2 transition-colors hover:text-[#B98B3C] ${
                toursMenuOpen || location.pathname.startsWith("/tours") ? "text-[#B98B3C] font-semibold" : ""
              }`}
            >
              <span>Tours & Journeys</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${toursMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {toursMenuOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[560px] rounded-2xl bg-white p-6 shadow-xl border border-[rgba(20,32,27,0.10)] z-50 animate-in fade-in duration-200">
                <div className="flex items-center justify-between pb-3 border-b border-[rgba(20,32,27,0.08)]">
                  <span className="eyebrow">Explore Styles</span>
                  <Link to="/tours" className="text-xs font-semibold text-[#1E3B33] hover:text-[#B98B3C]">
                    View all 28 packages →
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-2.5 py-4">
                  {categories.slice(1, 11).map((cat) => (
                    <Link
                      key={cat}
                      to="/tours"
                      search={{ category: cat }}
                      onClick={() => setToursMenuOpen(false)}
                      className="group flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#14201B] hover:bg-[#FAF8F3] hover:text-[#B98B3C] transition"
                    >
                      <span className="truncate">{cat}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition group-hover:opacity-100 group-hover:translate-x-0" />
                    </Link>
                  ))}
                </div>

                <div className="pt-3 border-t border-[rgba(20,32,27,0.08)] flex items-center justify-between text-xs text-[#5B6660]">
                  <span>Looking for authentic handicraft & textiles?</span>
                  <Link
                    to="/store"
                    onClick={() => setToursMenuOpen(false)}
                    className="font-semibold text-[#1E3B33] hover:text-[#B98B3C] inline-flex items-center gap-1"
                  >
                    TakinMart Store (takinmart.bt)
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 2. Destinations Mega Menu */}
          <div className="relative" ref={destRef}>
            <button
              type="button"
              onClick={() => {
                setDestMenuOpen(!destMenuOpen);
                setToursMenuOpen(false);
                setContactOpen(false);
              }}
              className={`flex items-center gap-1.5 py-2 transition-colors hover:text-[#B98B3C] ${
                destMenuOpen || location.pathname.startsWith("/destinations") ? "text-[#B98B3C] font-semibold" : ""
              }`}
            >
              <span>Destinations</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${destMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {destMenuOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[640px] rounded-2xl bg-white p-6 shadow-xl border border-[rgba(20,32,27,0.10)] z-50 animate-in fade-in duration-200">
                <div className="flex items-center justify-between pb-3 border-b border-[rgba(20,32,27,0.08)]">
                  <span className="eyebrow">Himalayan Regions</span>
                  <Link to="/destinations" className="text-xs font-semibold text-[#1E3B33] hover:text-[#B98B3C]">
                    Destinations Overview →
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-5 py-4">
                  {destinationGroups.map((group) => (
                    <div key={group.country} className="space-y-1.5">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#B98B3C]">
                        {group.country}
                      </div>
                      <div className="space-y-1">
                        {group.places.map((place) => (
                          <Link
                            key={place.name}
                            to="/destinations"
                            onClick={() => setDestMenuOpen(false)}
                            className="block rounded-lg p-1.5 hover:bg-[#FAF8F3] transition"
                          >
                            <div className="text-sm font-medium text-[#14201B]">{place.name}</div>
                            <div className="text-[11px] text-[#5B6660]">{place.desc}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 3. Experiences */}
          <Link
            to="/experiences"
            className={`transition-colors hover:text-[#B98B3C] ${
              location.pathname === "/experiences" ? "text-[#B98B3C] font-semibold" : ""
            }`}
          >
            Experiences
          </Link>

          {/* 4. Travel Guide */}
          <Link
            to="/guidebook"
            className={`transition-colors hover:text-[#B98B3C] ${
              location.pathname === "/guidebook" ? "text-[#B98B3C] font-semibold" : ""
            }`}
          >
            Travel Guide
          </Link>

          {/* 5. Contact (Popover grouped by region) */}
          <div className="relative" ref={contactRef}>
            <button
              type="button"
              onClick={() => {
                setContactOpen(!contactOpen);
                setToursMenuOpen(false);
                setDestMenuOpen(false);
              }}
              className={`flex items-center gap-1.5 py-2 transition-colors hover:text-[#B98B3C] ${
                contactOpen || location.pathname === "/contact" ? "text-[#B98B3C] font-semibold" : ""
              }`}
            >
              <span>Contact</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${contactOpen ? "rotate-180" : ""}`} />
            </button>

            {contactOpen && (
              <div className="absolute right-0 top-full mt-3 w-80 rounded-2xl bg-white p-5 shadow-xl border border-[rgba(20,32,27,0.10)] z-50 animate-in fade-in duration-200">
                <div className="pb-3 border-b border-[rgba(20,32,27,0.08)] flex items-center justify-between">
                  <span className="eyebrow">Direct Regional Desks</span>
                  <Link to="/contact" className="text-[11px] font-semibold text-[#1E3B33] hover:text-[#B98B3C]">
                    Full Directory →
                  </Link>
                </div>

                <div className="space-y-3 py-3 text-xs">
                  <div className="flex items-start gap-2.5">
                    <span className="text-base leading-none">🇧🇹</span>
                    <div>
                      <div className="font-semibold text-[#14201B]">Bhutan Head Office</div>
                      <a href="tel:+97517970050" className="text-[#5B6660] hover:text-[#B98B3C]">
                        +975-1797-0050
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#14201B]">24/7 Official WhatsApp</div>
                      <a
                        href="https://wa.me/918514889385"
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-700 font-medium hover:underline"
                      >
                        +91-8514889385
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="text-base leading-none">🇮🇳</span>
                    <div>
                      <div className="font-semibold text-[#14201B]">India Desk</div>
                      <a href="tel:+919874717676" className="text-[#5B6660] hover:text-[#B98B3C]">
                        +91-9874717676
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="text-base leading-none">🇦🇺</span>
                    <div>
                      <div className="font-semibold text-[#14201B]">Australia Desk</div>
                      <a href="tel:+61404343370" className="text-[#5B6660] hover:text-[#B98B3C]">
                        +61-404-343-370
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="text-base leading-none">🇬🇧</span>
                    <div>
                      <div className="font-semibold text-[#14201B]">United Kingdom Desk</div>
                      <a href="tel:+447586203728" className="text-[#5B6660] hover:text-[#B98B3C]">
                        +44-7586203728
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[rgba(20,32,27,0.08)]">
                  <Link
                    to="/contact"
                    className="block text-center rounded-xl bg-[#FAF8F3] py-2 text-xs font-semibold text-[#1E3B33] hover:bg-[#F2EEE6] transition"
                  >
                    Send an enquiry &rarr;
                  </Link>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Nav (International elements & Plan Tour pill) */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Language Indicator */}
          <div className="flex items-center gap-1.5 text-xs text-[#5B6660] border border-[rgba(20,32,27,0.12)] rounded-full px-3 py-1.5">
            <Globe className="w-3.5 h-3.5 text-[#B98B3C]" />
            <span className="font-medium">EN</span>
          </div>

          {/* Currency Selector */}
          <CurrencySelector compact />

          {/* Plan Tour pill button */}
          <Link to="/plan" className="btn-pill-primary">
            Plan Tour
          </Link>
        </div>

        {/* Mobile: Logo + Plan Tour pill + Hamburger */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <Link to="/plan" className="btn-pill-primary text-xs py-2 px-3.5">
            Plan Tour
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 text-[#14201B] hover:text-[#B98B3C]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen White Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[72px] bottom-0 bg-white z-40 overflow-y-auto px-6 py-8 flex flex-col justify-between border-t border-[rgba(20,32,27,0.08)] lg:hidden">
          <div className="space-y-6">
            <div className="space-y-4">
              <Link
                to="/tours"
                onClick={() => setMobileMenuOpen(false)}
                className="block font-display text-2xl font-light text-[#14201B] hover:text-[#B98B3C]"
              >
                Tours & Journeys
              </Link>
              <Link
                to="/destinations"
                onClick={() => setMobileMenuOpen(false)}
                className="block font-display text-2xl font-light text-[#14201B] hover:text-[#B98B3C]"
              >
                Destinations
              </Link>
              <Link
                to="/experiences"
                onClick={() => setMobileMenuOpen(false)}
                className="block font-display text-2xl font-light text-[#14201B] hover:text-[#B98B3C]"
              >
                Experiences
              </Link>
              <Link
                to="/guidebook"
                onClick={() => setMobileMenuOpen(false)}
                className="block font-display text-2xl font-light text-[#14201B] hover:text-[#B98B3C]"
              >
                Travel Guide
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block font-display text-2xl font-light text-[#14201B] hover:text-[#B98B3C]"
              >
                Contact
              </Link>
            </div>

            <div className="pt-6 border-t border-[rgba(20,32,27,0.08)] flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-xs text-[#5B6660] border border-[rgba(20,32,27,0.12)] rounded-full px-3 py-1.5">
                <Globe className="w-3.5 h-3.5 text-[#B98B3C]" />
                <span className="font-medium">EN</span>
              </div>
              <CurrencySelector />
            </div>

            <div className="pt-4 space-y-2 text-xs text-[#5B6660]">
              <div className="eyebrow">Regional Desks</div>
              <div className="flex items-center gap-2">
                <span>🇧🇹 Bhutan:</span>
                <a href="tel:+97517970050" className="font-medium text-[#14201B]">+975-1797-0050</a>
              </div>
              <div className="flex items-center gap-2">
                <span>💬 WhatsApp:</span>
                <a href="https://wa.me/918514889385" className="font-medium text-emerald-700">+91-8514889385</a>
              </div>
              <div className="flex items-center gap-2">
                <span>🇮🇳 India:</span>
                <a href="tel:+919874717676" className="font-medium text-[#14201B]">+91-9874717676</a>
              </div>
              <div className="flex items-center gap-2">
                <span>🇦🇺 Australia:</span>
                <a href="tel:+61404343370" className="font-medium text-[#14201B]">+61-404-343-370</a>
              </div>
              <div className="flex items-center gap-2">
                <span>🇬🇧 United Kingdom:</span>
                <a href="tel:+447586203728" className="font-medium text-[#14201B]">+44-7586203728</a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-[rgba(20,32,27,0.08)]">
            <Link
              to="/plan"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-pill-primary w-full justify-center"
            >
              Plan Your Tour
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
