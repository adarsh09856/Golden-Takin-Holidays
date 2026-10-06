import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { CalendarDays, Star, Users, MessageSquareQuote } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/Reveal";
import {
  listApprovedTestimonials,
  listUpcomingDepartures,
  seatsLeft,
  submitTestimonial,
  type Departure,
  type Testimonial,
} from "@/lib/tourism";

export function UpcomingDepartures() {
  const [rows, setRows] = useState<Departure[]>([]);
  useEffect(() => {
    void listUpcomingDepartures(6).then(setRows);
  }, []);
  if (rows.length === 0) return null;

  return (
    <section className="section-padding bg-white">
      <div className="site-container">
        <span className="eyebrow eyebrow-line">Fixed departures</span>
        <h2 className="mt-3 mb-10 font-display text-4xl sm:text-5xl font-light text-[#14201B]">
          Join an upcoming <em>group trip</em>
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((d, i) => {
            const left = seatsLeft(d);
            const fill = d.seats_total ? Math.round((d.seats_booked / d.seats_total) * 100) : 0;
            return (
              <Reveal key={d.id} delay={i * 0.05}>
                <article className="premium-card flex flex-col justify-between p-6 h-full">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#5B6660]">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <CalendarDays className="h-4 w-4 text-[#B98B3C]" />
                        {new Date(d.start_date).toLocaleDateString(undefined, {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      <span className="rounded-full bg-[#FAF8F3] border border-[rgba(20,32,27,0.08)] px-2.5 py-0.5 font-semibold text-[#14201B]">
                        {d.status}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-light leading-snug text-[#14201B]">
                      {d.tour_name}
                    </h3>

                    <div className="mt-4 h-1.5 rounded-full bg-[#F2EEE6]">
                      <div
                        className="h-full rounded-full bg-[#1E3B33]"
                        style={{ width: `${fill}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[rgba(20,32,27,0.08)]">
                    <div className="flex items-center justify-between text-sm mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#5B6660]">
                        <Users className="h-3.5 w-3.5 text-[#B98B3C]" />
                        {left} seats left
                      </span>
                      {d.price_usd > 0 && (
                        <span className="font-display text-lg font-normal text-[#14201B]">
                          USD {d.price_usd.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <Link
                      to="/tours/$slug"
                      params={{ slug: d.tour_slug }}
                      className="btn-pill-secondary w-full text-xs py-2.5 justify-center"
                    >
                      View package
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function GuestReviews() {
  const [rows, setRows] = useState<Testimonial[]>([]);
  const [form, setForm] = useState({ guest_name: "", country: "", rating: 5, quote: "" });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    void listApprovedTestimonials(6).then(setRows);
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.guest_name.trim() || !form.quote.trim()) {
      toast.error("Please add your name and review");
      return;
    }
    try {
      await submitTestimonial({
        ...form,
        guest_name: form.guest_name.trim(),
        quote: form.quote.trim(),
        country: form.country || null,
      });
      toast.success("Thank you! Your review will appear after approval.");
      setForm({ guest_name: "", country: "", rating: 5, quote: "" });
      setOpen(false);
    } catch (err) {
      toast.error("Could not send review", { description: (err as Error).message });
    }
  };

  return (
    <section className="section-padding bg-white">
      <div className="site-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow eyebrow-line">Guest stories</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#14201B] leading-tight">
              What our <em>travellers</em> say
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="btn-pill-secondary text-sm"
          >
            {open ? "Cancel" : "Share your experience"}
          </button>
        </div>

        {open && (
          <form
            onSubmit={submit}
            className="mb-10 premium-card p-6 sm:p-8 grid gap-4 sm:grid-cols-2"
          >
            <input
              value={form.guest_name}
              onChange={(e) => setForm({ ...form, guest_name: e.target.value })}
              placeholder="Your name"
              maxLength={80}
              className="rounded-xl border border-[rgba(20,32,27,0.12)] bg-[#FAF8F3] px-4 py-3 text-sm text-[#14201B] outline-none"
            />
            <input
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              placeholder="Country"
              maxLength={60}
              className="rounded-xl border border-[rgba(20,32,27,0.12)] bg-[#FAF8F3] px-4 py-3 text-sm text-[#14201B] outline-none"
            />
            <div className="flex items-center gap-1.5 sm:col-span-2 py-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  key={n}
                  aria-label={`${n} stars`}
                  onClick={() => setForm({ ...form, rating: n })}
                >
                  <Star
                    className={`h-5 w-5 text-[#B98B3C] ${
                      n <= form.rating ? "fill-[#B98B3C]" : "opacity-30"
                    }`}
                  />
                </button>
              ))}
            </div>
            <textarea
              value={form.quote}
              onChange={(e) => setForm({ ...form, quote: e.target.value })}
              rows={3}
              maxLength={800}
              placeholder="Tell us about your trip…"
              className="rounded-xl border border-[rgba(20,32,27,0.12)] bg-[#FAF8F3] px-4 py-3 text-sm text-[#14201B] outline-none sm:col-span-2"
            />
            <button
              type="submit"
              className="btn-pill-primary sm:col-span-2 justify-center"
            >
              Submit review
            </button>
          </form>
        )}

        {/* Calm empty state: "Be the first to share your Bhutan story." No fake reviews or badges */}
        {rows.length === 0 ? (
          <div className="rounded-2xl border border-[rgba(20,32,27,0.10)] bg-[#FAF8F3] py-16 px-6 text-center">
            <MessageSquareQuote className="w-8 h-8 mx-auto text-[#B98B3C] mb-3 opacity-60" />
            <p className="font-display text-xl sm:text-2xl font-light text-[#14201B]">
              Be the first to share your Bhutan story.
            </p>
            <p className="mt-2 text-sm text-[#5B6660] font-light max-w-md mx-auto">
              We operate exclusively with genuine traveler feedback. Once your journey concludes, share your experience here.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.05}>
                <article className="premium-card flex flex-col justify-between p-6 sm:p-7 h-full">
                  <div>
                    <div className="flex gap-1 text-[#B98B3C] mb-4">
                      {Array.from({ length: r.rating }).map((_, k) => (
                        <Star key={k} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-[15px] text-[#14201B] leading-relaxed font-light italic">
                      “{r.quote}”
                    </p>
                  </div>
                  <p className="mt-6 pt-4 border-t border-[rgba(20,32,27,0.08)] text-xs text-[#5B6660]">
                    <span className="font-semibold text-[#14201B]">{r.guest_name}</span>
                    {r.country ? ` · ${r.country}` : ""}
                    {r.tour_name ? ` · ${r.tour_name}` : ""}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
