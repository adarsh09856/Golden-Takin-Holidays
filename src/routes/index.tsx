import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Award, Calendar, Camera, ChevronDown, Compass, Globe2, Heart, Leaf, MapPin, Mountain, Quote, Search, Send, Shield, Sparkles, Star, Users } from "lucide-react";
import { useState } from "react";
import hero from "@/assets/hero-bhutan.jpg";
import tigersNest from "@/assets/tigers-nest.jpg";
import festival from "@/assets/festival.jpg";
import culture from "@/assets/culture.jpg";
import { categories, destinations, experiences, tours } from "@/lib/data";
import { useAllTours } from "@/lib/tours-store";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { TourCard } from "@/components/TourCard";
import { PanoramaViewer } from "@/components/PanoramaViewer";
import { useSiteSettings } from "@/lib/site-store";
import { GuestReviews, UpcomingDepartures } from "@/components/HomeLive";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Golden Takin Holidays | Bhutan Tour Packages & Travel Experts" },
      { name: "description", content: "Golden Takin Holidays is Bhutan's TCB-licensed inbound tour operator offering customised holiday packages, hotel booking, VISA processing, car rental and corporate tours." },
      { name: "keywords", content: "Bhutan tour package, Bhutan travel agency, Bhutan holiday package, best travel agency in Bhutan, Bhutan inbound tour operator, Golden Takin Holidays" },
      { property: "og:title", content: "Golden Takin Holidays | Bhutan Tour Packages & Travel Experts" },
      { property: "og:description", content: "Golden Takin Holidays is Bhutan's TCB-licensed inbound tour operator offering customised holiday packages, hotel booking, VISA processing, car rental and corporate tours." },
    ],
  }),
});

const features = [
  { icon: Sparkles, title: "Custom Itineraries", desc: "Every route shaped around pace, purpose and season." },
  { icon: Award, title: "Expert Local Guides", desc: "Licensed Bhutanese specialists, not generic escorts." },
  { icon: Leaf, title: "Sustainable Tourism", desc: "Measured travel that protects culture and valleys." },
  { icon: Heart, title: "Cultural Immersion", desc: "Homes, artisans, rituals and festival access." },
  { icon: Mountain, title: "Spiritual Journeys", desc: "Pilgrimage routes with quiet acclimatization." },
  { icon: Shield, title: "Happiness Guaranteed", desc: "24/7 support from inquiry through departure." },
];

const stats = [
  { n: `${tours.length}`, l: "Curated packages" },
  { n: `${categories.length - 1}`, l: "Travel styles" },
  { n: `${destinations.length}`, l: "Valleys & regions" },
  { n: "24/7", l: "Trip support" },
];

const process = [
  { step: "01", title: "Tell us the trip", desc: "Share dates, group size and the kind of Bhutan you want — culture, trekking, birding, wellness or a corporate off-site." },
  { step: "02", title: "Receive a costed plan", desc: "We return a day-by-day itinerary with hotels, guide, transport, permits and the SDF clearly itemised." },
  { step: "03", title: "Permits & visa handled", desc: "As a TCB-licensed operator we file your visa and route permits and confirm every booking on your behalf." },
  { step: "04", title: "Travel with our team", desc: "Licensed English-speaking guide, private vehicle and a 24/7 Thimphu desk for the whole journey." },
];

function Home() {
  const settings = useSiteSettings();
  const allTours = useAllTours();
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState(0);
  const [activeDestCountry, setActiveDestCountry] = useState("All");
  const [q, setQ] = useState("");
  const [dates, setDates] = useState("");
  const [guests, setGuests] = useState("");
  const [ask, setAsk] = useState("");

  const askAssistant = (text: string) => {
    window.dispatchEvent(new CustomEvent("gth:ask-assistant", { detail: text }));
  };

  const runSearch = () => {
    navigate({
      to: "/tours",
      search: { q: q.trim(), category: categories[activeCat] ?? "All Tours", dates: dates.trim(), guests: guests.trim() },
    });
  };
  const previewPanos = [
    { title: "Tiger's Nest at dawn", image: tigersNest, views: 0, note: "The cliff-clinging Taktsang monastery. Drag to circle the rock face." },
    { title: "Festival courtyard", image: festival, views: 0, note: "Masked dance and saffron color in a dzong courtyard." },
    { title: "Weaver's atelier", image: culture, views: 0, note: "A working textile studio in a heritage farmhouse." },
  ];

  return (
    <>
      {/* ============ 1. HERO (min-height 92dvh) ============ */}
      <section className="relative min-h-[85dvh] sm:min-h-[92dvh] bg-[#FAF8F3] pt-24 pb-14 sm:pt-28 lg:pt-32 lg:pb-28 overflow-hidden">
        <div className="site-container">
          <div className="grid gap-10 lg:gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Heading, Subtitle, CTAs, Trust points */}
            <div className="lg:col-span-7">
              {/* Pill label */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(185,139,60,0.30)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#B98B3C] shadow-sm mb-5 sm:mb-6">
                <span>TCB-licensed · Thimphu, Bhutan</span>
              </div>

              {/* H1 with one italic gold word */}
              <h1 className="font-display text-[36px] leading-[1.08] sm:text-[56px] lg:text-[68px] xl:text-[76px] font-light text-[#14201B] tracking-tight">
                Explore <em>Bhutan</em>, Nepal, Tibet &amp; India (NE) with Us
              </h1>

              <p className="mt-4 sm:mt-6 text-base sm:text-xl text-[#5B6660] leading-relaxed max-w-2xl font-light">
                Journeys That Stay With You — Curated Cultural Tours, Academic Field Studies, Corporate MICE Retreats, Romantic Honeymoons &amp; Trans-Himalayan Expeditions.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/plan" className="btn-pill-primary">
                  <Sparkles className="w-4 h-4 text-[#B98B3C]" />
                  <span>Plan with AI</span>
                </Link>
                <Link to="/tours" className="btn-link-arrow">
                  <span>All Tours</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Clean row of 3 small items with icons */}
              <div className="mt-10 pt-8 border-t border-[rgba(20,32,27,0.10)] grid gap-4 sm:grid-cols-3 text-xs text-[#5B6660]">
                <div className="flex items-center gap-2.5">
                  <Shield className="h-4 w-4 shrink-0 text-[#B98B3C]" />
                  <span className="font-medium text-[#14201B]">TCB-licensed inbound operator</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Award className="h-4 w-4 shrink-0 text-[#B98B3C]" />
                  <span className="font-medium text-[#14201B]">28 ready-to-book packages</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe2 className="h-4 w-4 shrink-0 text-[#B98B3C]" />
                  <span className="font-medium text-[#14201B]">Visa, SDF &amp; permits handled</span>
                </div>
              </div>
            </div>

            {/* Right Column: Large rounded photo with smaller overlapping photo and white chip */}
            <div className="relative lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[480px]">
                {/* Main large photo */}
                <div className="aspect-[4/5] overflow-hidden rounded-[24px] border border-[rgba(20,32,27,0.08)] bg-white shadow-xl">
                  <img
                    src={hero}
                    alt="Bhutan valley landscape"
                    className="h-full w-full object-cover img-zoom"
                  />
                </div>

                {/* Overlapping smaller photo */}
                <div className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 w-44 sm:w-56 aspect-[4/5] overflow-hidden rounded-[20px] border-4 border-white shadow-2xl bg-white hidden sm:block">
                  <img
                    src={tigersNest}
                    alt="Tiger's Nest monastery"
                    className="h-full w-full object-cover img-zoom"
                  />
                </div>

                {/* Small white chip */}
                <div className="absolute -top-3 right-4 rounded-full border border-[rgba(20,32,27,0.08)] bg-white/95 px-4 py-2 text-xs font-semibold text-[#14201B] shadow-md backdrop-blur">
                  <span className="text-[#B98B3C]">28 packages</span> · 8 valleys &amp; regions
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Floating Search Bar & Category Pills */}
          <div className="mt-16 pt-8">
            {/* Single horizontally scrollable row of the 15 category pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide">
              {categories.map((c, i) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActiveCat(i)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition ${
                    activeCat === i
                      ? "bg-[#1E3B33] text-white shadow-sm"
                      : "bg-white text-[#5B6660] border border-[rgba(20,32,27,0.10)] hover:border-[#B98B3C] hover:text-[#14201B]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Floating Search Bar */}
            <div className="rounded-2xl border border-[rgba(20,32,27,0.10)] bg-white p-3 shadow-lg">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runSearch();
                }}
                className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto]"
              >
                <div className="flex items-center gap-3 rounded-xl bg-[#FAF8F3] px-3.5 py-2.5 border border-[rgba(20,32,27,0.06)]">
                  <Search className="h-4 w-4 shrink-0 text-[#B98B3C]" />
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Destination or experience"
                    aria-label="Destination or experience"
                    className="min-w-0 flex-1 bg-transparent text-base sm:text-sm text-[#14201B] outline-none placeholder:text-[#5B6660]"
                  />
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-[#FAF8F3] px-3.5 py-2.5 border border-[rgba(20,32,27,0.06)]">
                  <Calendar className="h-4 w-4 shrink-0 text-[#B98B3C]" />
                  <input
                    type="date"
                    value={dates}
                    min={new Date().toISOString().slice(0, 10)}
                    onChange={(e) => setDates(e.target.value)}
                    aria-label="Travel date"
                    className="min-w-0 flex-1 bg-transparent text-base sm:text-sm text-[#14201B] outline-none"
                  />
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-[#FAF8F3] px-3.5 py-2.5 border border-[rgba(20,32,27,0.06)]">
                  <Users className="h-4 w-4 shrink-0 text-[#B98B3C]" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    aria-label="Guests"
                    className="min-w-0 flex-1 bg-transparent text-base sm:text-sm text-[#14201B] outline-none"
                  >
                    <option value="">Guests</option>
                    {["1", "2", "3", "4", "5", "6", "8", "10", "15+"].map((g) => (
                      <option key={g} value={g}>
                        {g} {g === "1" ? "traveller" : "travellers"}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn-pill-primary w-full sm:w-auto"
                >
                  <span>Search</span>
                </button>
              </form>

              {/* Popular chips */}
              <div className="flex flex-wrap items-center gap-2 px-3 pt-3 text-xs text-[#5B6660]">
                <span className="font-semibold text-[#14201B]">Popular:</span>
                {["Tiger's Nest", "Honeymoon", "Trekking", "Birdwatching", "Family", "Punakha"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setQ(s);
                      navigate({
                        to: "/tours",
                        search: { q: s, category: "All Tours", dates: dates.trim(), guests: guests.trim() },
                      });
                    }}
                    className="rounded-full bg-[#FAF8F3] border border-[rgba(20,32,27,0.08)] px-3 py-1 font-medium text-[#14201B] transition hover:border-[#B98B3C] hover:text-[#B98B3C]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 3. WHY US (Sand Background, Two Columns, No Card Grid) ============ */}
      <section className="bg-[#F2EEE6] section-padding border-y border-[rgba(20,32,27,0.06)]">
        <div className="site-container">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Eyebrow, H2, and one short line */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <span className="eyebrow eyebrow-line">Why Golden Takin</span>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-light text-[#14201B] leading-tight">
                Quiet confidence, <em>sacred hospitality</em>.
              </h2>
              <p className="mt-6 text-lg text-[#5B6660] leading-relaxed font-light">
                We operate exclusively as a licensed inbound DMC headquartered in Thimphu — no intermediaries, no generic tour buses.
              </p>
            </div>

            {/* Right Column: 6 rows separated by hairlines */}
            <div className="lg:col-span-7 divide-y divide-[rgba(20,32,27,0.10)] border-y border-[rgba(20,32,27,0.10)]">
              {features.map((f, idx) => (
                <div key={f.title} className="py-6 sm:py-7 flex items-start gap-5">
                  <div className="shrink-0 pt-1">
                    <span className="h-5 w-5 flex items-center justify-center text-[#B98B3C]">
                      <span className="w-4 h-0.5 bg-[#B98B3C] inline-block" />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-sans text-lg font-semibold text-[#14201B]">
                      {f.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] text-[#5B6660] leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 4. FEATURED PACKAGES ============ */}
      <section className="section-padding bg-white">
        <div className="site-container">
          {/* Header */}
          <div className="mb-14 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow eyebrow-line">Featured packages</span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#14201B] leading-tight">
                Premium tours, <em>picked by hand</em>.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-lg text-[#5B6660] leading-relaxed font-light">
                Every card opens the full package — day-by-day itinerary, official brochure, inclusions, exclusions and a direct booking request. All itineraries are built and operated by our own Thimphu team.
              </p>
            </div>
          </div>

          {/* Stats strip (4 columns, big numerals, thin dividers) */}
          <div className="mb-12 sm:mb-14 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x divide-[rgba(20,32,27,0.10)] border-y border-[rgba(20,32,27,0.10)] py-6 sm:py-8">
            <div className="px-3 sm:px-6 py-2 sm:py-4 text-center sm:text-left">
              <div className="font-display text-3xl sm:text-5xl font-light text-[#14201B]">{allTours.length}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-[#5B6660] font-medium">Curated packages</div>
            </div>
            <div className="px-3 sm:px-6 py-2 sm:py-4 text-center sm:text-left">
              <div className="font-display text-3xl sm:text-5xl font-light text-[#14201B]">15</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-[#5B6660] font-medium">Travel styles</div>
            </div>
            <div className="px-3 sm:px-6 py-2 sm:py-4 text-center sm:text-left">
              <div className="font-display text-3xl sm:text-5xl font-light text-[#14201B]">8</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-[#5B6660] font-medium">Valleys &amp; regions</div>
            </div>
            <div className="px-3 sm:px-6 py-2 sm:py-4 text-center sm:text-left">
              <div className="font-display text-3xl sm:text-5xl font-light text-[#14201B]">24/7</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-[#5B6660] font-medium">Trip support</div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mb-10 flex items-center gap-2 overflow-x-auto pb-3 scrollbar-hide">
            {categories.map((c, i) => (
              <button
                key={c}
                type="button"
                onClick={() => setActiveCat(i)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition ${
                  activeCat === i
                    ? "bg-[#1E3B33] text-white"
                    : "bg-[#FAF8F3] text-[#5B6660] border border-[rgba(20,32,27,0.08)] hover:border-[#B98B3C] hover:text-[#14201B]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* 3-column Grid (Desktop) / 1 mobile */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {allTours
              .filter((t) => activeCat === 0 || t.category === categories[activeCat])
              .slice(0, 6)
              .map((t, i) => (
                <Reveal key={t.slug} delay={i * 0.05}>
                  <TourCard tour={t} idx={i} />
                </Reveal>
              ))}
          </div>

          {/* Centered Button: View all tours */}
          <div className="mt-14 text-center">
            <Link to="/tours" className="btn-pill-primary">
              <span>View all tours</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ 5. DESTINATIONS ============ */}
      <section className="section-padding bg-white">
        <div className="site-container">
          <div className="mb-12 max-w-3xl">
            <span className="eyebrow eyebrow-line">Where to wander</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#14201B] leading-tight">
              Sacred <em>destinations</em>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#5B6660] leading-relaxed font-light">
              A clean visual map of valleys, cities and cultural regions your itinerary can combine.
            </p>
          </div>

          {/* Group by country tab row */}
          <div className="mb-10 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {["All", "Bhutan", "Nepal", "Tibet", "India North-East"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActiveDestCountry(c)}
                className={`shrink-0 rounded-full px-5 py-2 text-xs font-semibold transition ${
                  activeDestCountry === c
                    ? "bg-[#1E3B33] text-white shadow-sm"
                    : "bg-[#FAF8F3] text-[#5B6660] border border-[rgba(20,32,27,0.08)] hover:border-[#B98B3C] hover:text-[#14201B]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Grid of 8 image cards (4 cols desktop, 2 tablet, 1 mobile) */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations
              .filter(
                (d) =>
                  activeDestCountry === "All" ||
                  (d.country && d.country.toLowerCase().includes(activeDestCountry.toLowerCase()))
              )
              .map((d, i) => (
                <Reveal key={d.slug} delay={i * 0.04}>
                  <Link
                    to="/destinations"
                    className="group premium-card flex flex-col overflow-hidden h-full"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#FAF8F3]">
                      <img
                        src={d.image}
                        alt={d.name}
                        loading="lazy"
                        className="h-full w-full object-cover img-zoom"
                      />
                      <div className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#14201B] backdrop-blur shadow-sm">
                        {d.country ?? "Bhutan"}
                      </div>
                    </div>

                    <div className="p-5 flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="font-display text-2xl font-light text-[#14201B] group-hover:text-[#B98B3C] transition-colors">
                          {d.name}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#5B6660] leading-relaxed line-clamp-2">
                          {d.desc}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[rgba(20,32,27,0.08)] flex items-center justify-between text-xs font-semibold text-[#1E3B33] group-hover:text-[#B98B3C]">
                        <span>Explore</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      {/* ============ 6. 360° PREVIEW (LIGHT / SAND BACKGROUND) ============ */}
      <section className="section-padding bg-[#F2EEE6] border-y border-[rgba(20,32,27,0.06)]">
        <div className="site-container">
          <div className="mb-12 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow eyebrow-line">360° immersive preview</span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#14201B] leading-tight">
                See it, <em>then go</em>.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-lg text-[#5B6660] leading-relaxed font-light">
                Drag to rotate, scroll to zoom. Preview the valleys, dzongs and monasteries on your route before you commit — our team keeps the gallery updated season by season.
              </p>
            </div>
          </div>

          <Reveal>
            <PanoramaViewer panoramas={previewPanos} />
          </Reveal>

          {/* Hint row & staff-only manage gallery */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#5B6660]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white border border-[rgba(20,32,27,0.08)] px-3.5 py-1.5 font-medium text-[#14201B]">
                Drag to rotate
              </span>
              <span className="rounded-full bg-white border border-[rgba(20,32,27,0.08)] px-3.5 py-1.5 font-medium text-[#14201B]">
                Scroll to zoom
              </span>
              <span className="rounded-full bg-white border border-[rgba(20,32,27,0.08)] px-3.5 py-1.5 font-medium text-[#14201B]">
                Fullscreen available
              </span>
              <span className="rounded-full bg-white border border-[rgba(20,32,27,0.08)] px-3.5 py-1.5 font-medium text-[#14201B]">
                Auto-rotate on
              </span>
            </div>

            {/* Manage gallery (/operations) only shown to staff */}
            <div className="text-[11px] text-[#5B6660]">
              <Link to="/operations" className="hover:text-[#B98B3C] hover:underline">
                Staff: Manage gallery →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 7. SIGNATURE EXPERIENCES ============ */}
      <section className="section-padding bg-white">
        <div className="site-container">
          <div className="mb-14 max-w-3xl">
            <span className="eyebrow eyebrow-line">Signature experiences</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#14201B] leading-tight">
              Bookable <em>Himalayan</em> experiences
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#5B6660] leading-relaxed font-light">
              Spiritual, cultural, active and restorative panels that connect directly to related tour planning.
            </p>
          </div>

          {/* 2x2 grid of large 16:10 image cards with text BELOW the photo */}
          <div className="grid gap-8 md:grid-cols-2">
            {experiences.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.05}>
                <div className="group premium-card flex flex-col overflow-hidden h-full">
                  {/* 16:10 Photo */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#FAF8F3]">
                    <img
                      src={e.image}
                      alt={e.title}
                      loading="lazy"
                      className="h-full w-full object-cover img-zoom"
                    />
                    <div className="absolute top-3.5 left-3.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#14201B] backdrop-blur shadow-sm">
                      0{i + 1}
                    </div>
                  </div>

                  {/* Text BELOW the photo for maximum readability */}
                  <div className="p-6 sm:p-8 flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-light text-[#14201B] group-hover:text-[#B98B3C] transition-colors">
                        0{i + 1} {e.title}
                      </h3>
                      <p className="mt-3 text-[15px] text-[#5B6660] leading-relaxed font-light">
                        {e.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[rgba(20,32,27,0.08)] flex items-center justify-between">
                      <Link
                        to="/experiences"
                        className="btn-link-arrow text-sm font-semibold text-[#1E3B33] group-hover:text-[#B98B3C]"
                      >
                        <span>Discover experience</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 8. HOW WE WORK (Sand Background, Sticky Left, Timeline Right) ============ */}
      <section className="section-padding bg-[#F2EEE6] border-y border-[rgba(20,32,27,0.06)]">
        <div className="site-container">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Column (Sticky on desktop) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <span className="eyebrow eyebrow-line">How we work</span>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-light text-[#14201B] leading-tight">
                From enquiry to <em>arrival</em>.
              </h2>
              <div className="mt-8">
                <Link to="/contact" className="btn-pill-primary">
                  <span>Talk to our team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: 4 steps in a vertical timeline with a thin gold line and numbered circles 01-04 */}
            <div className="lg:col-span-7 relative pl-8 sm:pl-10 space-y-12 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-px before:bg-[rgba(185,139,60,0.35)]">
              {process.map((p) => (
                <div key={p.step} className="relative">
                  {/* Numbered circle */}
                  <div className="absolute -left-8 sm:-left-10 top-0 grid h-6 w-6 sm:h-8 sm:w-8 place-items-center rounded-full bg-white border border-[#B98B3C] text-[11px] sm:text-xs font-semibold text-[#14201B] shadow-sm">
                    {p.step}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-light text-[#14201B]">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[15px] sm:text-base text-[#5B6660] leading-relaxed font-light">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      <UpcomingDepartures />
      <GuestReviews />

      {/* ============ 10. FINAL CTA ============ */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        {/* Full-width bright photo with soft light gradient behind text */}
        <div className="absolute inset-0">
          <img
            src={hero}
            alt="Monastery at golden hour"
            className="h-full w-full object-cover"
          />
          {/* Soft daylight gradient only behind the text */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-white/60" />
        </div>

        <div className="relative site-container text-center">
          <Reveal>
            <div className="mx-auto max-w-2xl">
              <span className="eyebrow eyebrow-line">Begin your journey</span>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#14201B] leading-tight">
                Build the trip, <em>live it slowly</em>.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg text-[#5B6660] leading-relaxed font-light">
                Use the planning assistant, browse premium routes, or open the travel desk to create and update inquiries.
              </p>

              <div className="mt-9 flex flex-wrap justify-center items-center gap-4">
                <Link to="/plan" className="btn-pill-primary">
                  <Sparkles className="w-4 h-4 text-[#B98B3C]" />
                  <span>Plan with AI</span>
                </Link>
                <Link to="/tours" className="btn-pill-secondary">
                  <span>Browse tours</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
