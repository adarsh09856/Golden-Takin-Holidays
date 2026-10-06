import { Link } from "@tanstack/react-router";
import { MessageCircle, Mail, Sparkles } from "lucide-react";

export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-[rgba(20,32,27,0.10)] px-4 py-2.5 flex items-center justify-between gap-2 sm:hidden shadow-lg">
      {/* 1. Enquire */}
      <Link
        to="/contact"
        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[rgba(20,32,27,0.15)] bg-white py-2 text-xs font-semibold text-[#14201B]"
      >
        <Mail className="w-3.5 h-3.5 text-[#B98B3C]" />
        <span>Enquire</span>
      </Link>

      {/* 2. WhatsApp */}
      <a
        href="https://wa.me/918514889385?text=Hi%20Golden%20Takin%20Holidays%2C%20I%20would%20like%20to%20plan%20a%20Bhutan%20trip."
        target="_blank"
        rel="noreferrer"
        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-600 py-2 text-xs font-semibold text-white shadow-sm"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        <span>WhatsApp</span>
      </a>

      {/* 3. Plan with AI */}
      <Link
        to="/plan"
        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1E3B33] py-2 text-xs font-semibold text-white shadow-sm"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#B98B3C]" />
        <span>Plan with AI</span>
      </Link>
    </div>
  );
}
