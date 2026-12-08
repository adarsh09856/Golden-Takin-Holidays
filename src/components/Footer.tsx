import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, MessageCircle, ShieldCheck, ExternalLink } from "lucide-react";
import emblem from "@/assets/takin-emblem.png";

export function Footer({ onOpenPromo }: { onOpenPromo?: () => void }) {
  return (
    <footer className="relative bg-[#1E3B33] text-[#FAF8F3] pt-16 pb-12 border-t border-[rgba(255,255,255,0.08)]">
      {/* 4 Clean Columns with generous spacing and 15px+ text */}
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-12 pb-16 border-b border-[rgba(250,248,243,0.12)]">
          {/* Column 1: Brand & Licensing (Span 4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 overflow-hidden rounded-xl bg-[#FAF8F3] p-1 shrink-0">
                <img src={emblem} alt="Golden Takin Emblem" className="h-full w-full object-contain" />
              </div>
              <div>
                <div className="font-display text-xl font-normal text-white">
                  Golden Takin Holidays
                </div>
                <div className="text-[11px] tracking-[0.16em] uppercase text-[#B98B3C]">
                  Journeys That Stay With You
                </div>
              </div>
            </div>

            <p className="text-[15px] text-[#FAF8F3]/80 leading-relaxed font-light">
              Kingdom of Bhutan's licensed premier inbound operator crafting tailor-made cultural tours, academic field studies, corporate MICE retreats, romantic honeymoon escapes, and cross-border Himalayan circuits across Bhutan, Nepal, Tibet, and India (NE).
            </p>

            <div className="space-y-2 text-sm text-[#FAF8F3]/85 pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B98B3C] shrink-0 mt-1" />
                <span>Norzin Lam, Post Box 1024, Thimphu, Kingdom of Bhutan</span>
              </div>
              <div className="flex items-center gap-2 pt-1 text-xs">
                <span className="text-[#B98B3C] font-semibold">Web:</span>
                <a href="https://www.goldentakinholidays.bt" className="hover:text-[#B98B3C] underline">
                  www.goldentakinholidays.bt
                </a>
                <span>·</span>
                <a href="https://www.takinmart.bt" target="_blank" rel="noreferrer" className="hover:text-[#B98B3C] underline">
                  www.takinmart.bt
                </a>
              </div>
            </div>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-medium text-white border border-white/10">
                <ShieldCheck className="w-4 h-4 text-[#B98B3C]" />
                <span>Department of Tourism (DoT) Licensed DMC · License &amp; TCB Verified</span>
              </div>
            </div>
          </div>

          {/* Column 2: Global Contact Desks (Span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="eyebrow text-[#B98B3C]">Global Contact Desks</h4>
            <ul className="space-y-4 text-[15px]">
              <li>
                <div className="text-xs uppercase tracking-wider text-[#FAF8F3]/60 font-medium">Bhutan Head Office</div>
                <a href="tel:+97517970050" className="flex items-center gap-2 text-white hover:text-[#B98B3C] transition mt-0.5">
                  <span>🇧🇹</span>
                  <span>+975-1797-0050</span>
                </a>
              </li>

              <li>
                <div className="text-xs uppercase tracking-wider text-[#FAF8F3]/60 font-medium">24/7 Official WhatsApp</div>
                <a
                  href="https://wa.me/918514889385"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition mt-0.5 font-medium"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>+91-8514889385</span>
                </a>
              </li>

              <li>
                <div className="text-xs uppercase tracking-wider text-[#FAF8F3]/60 font-medium">India Desk</div>
                <a href="tel:+919874717676" className="flex items-center gap-2 text-white hover:text-[#B98B3C] transition mt-0.5">
                  <span>🇮🇳</span>
                  <span>+91-9874717676</span>
                </a>
              </li>

              <li>
                <div className="text-xs uppercase tracking-wider text-[#FAF8F3]/60 font-medium">Australia Support Desk</div>
                <a href="tel:+61404343370" className="flex items-center gap-2 text-white hover:text-[#B98B3C] transition mt-0.5">
                  <span>🇦🇺</span>
                  <span>+61-404-343-370</span>
                </a>
              </li>

              <li>
                <div className="text-xs uppercase tracking-wider text-[#FAF8F3]/60 font-medium">United Kingdom Desk</div>
                <a href="tel:+447586203728" className="flex items-center gap-2 text-white hover:text-[#B98B3C] transition mt-0.5">
                  <span>🇬🇧</span>
                  <span>+44-7586203728</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Departments (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="eyebrow text-[#B98B3C]">Official Departments</h4>
            <ul className="space-y-3 text-[14px] text-[#FAF8F3]/85">
              <li>
                <div className="text-xs text-[#FAF8F3]/60">Inquiries &amp; Planning</div>
                <a href="mailto:info@goldentakinholidays.bt" className="hover:text-[#B98B3C] underline">
                  info@goldentakinholidays.bt
                </a>
              </li>
              <li>
                <div className="text-xs text-[#FAF8F3]/60">Operations &amp; Fleet</div>
                <a href="mailto:office@goldentakinholidays.bt" className="hover:text-[#B98B3C] underline">
                  office@goldentakinholidays.bt
                </a>
              </li>
              <li>
                <div className="text-xs text-[#FAF8F3]/60">B2B Partners &amp; DMAs</div>
                <a href="mailto:bdm@goldentakinholidays.bt" className="hover:text-[#B98B3C] underline">
                  bdm@goldentakinholidays.bt
                </a>
              </li>
              <li>
                <div className="text-xs text-[#FAF8F3]/60">24/7 Guest Assistance</div>
                <a href="mailto:support@goldentakinholidays.bt" className="hover:text-[#B98B3C] underline">
                  support@goldentakinholidays.bt
                </a>
              </li>
              <li>
                <div className="text-xs text-[#FAF8F3]/60">General Manager</div>
                <a href="mailto:gm@goldentakinholidays.bt" className="hover:text-[#B98B3C] underline">
                  gm@goldentakinholidays.bt
                </a>
              </li>
              <li>
                <div className="text-xs text-[#FAF8F3]/60">Executive Leadership</div>
                <a href="mailto:ceo@goldentakinholidays.bt" className="hover:text-[#B98B3C] underline">
                  ceo@goldentakinholidays.bt
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Destinations & Trade (Span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="eyebrow text-[#B98B3C]">Destinations &amp; Trade</h4>
            <ul className="space-y-2.5 text-[15px] text-[#FAF8F3]/85">
              <li>
                <Link to="/tours" className="hover:text-[#B98B3C] transition">
                  All 28 Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/guidebook" className="hover:text-[#B98B3C] transition">
                  20-Chapter Bhutan Guidebook
                </Link>
              </li>
              <li>
                <Link to="/b2b-portal" className="hover:text-[#B98B3C] transition">
                  B2B Partner DMA Portal
                </Link>
              </li>
              <li>
                <Link to="/kyc" className="hover:text-[#B98B3C] transition">
                  Mandatory Guest KYC &amp; Permits
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#B98B3C] transition">
                  Terms &amp; Immigration Rules
                </Link>
              </li>
              <li>
                <Link to="/cancellation" className="hover:text-[#B98B3C] transition">
                  Cancellation &amp; Refunds
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#B98B3C] transition">
                  Data Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/store" className="hover:text-[#B98B3C] transition flex items-center gap-1.5">
                  <span>Bhutan Craft Store (TakinMart)</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#B98B3C]" />
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#B98B3C] transition">
                  Traveler FAQ &amp; SDF Rates
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F3]/70">
          <div>
            © 2026 Golden Takin Holidays. Kingdom of Bhutan · All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link to="/guidebook" className="hover:text-[#B98B3C] transition">Guidebook</Link>
            <span>·</span>
            <Link to="/terms" className="hover:text-[#B98B3C] transition">Terms</Link>
            <span>·</span>
            <Link to="/cancellation" className="hover:text-[#B98B3C] transition">Cancellation</Link>
            <span>·</span>
            <Link to="/privacy" className="hover:text-[#B98B3C] transition">Privacy</Link>
            <span>·</span>
            <Link to="/kyc" className="hover:text-[#B98B3C] transition">KYC Intake</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
