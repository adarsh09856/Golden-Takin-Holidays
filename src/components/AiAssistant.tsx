import { useEffect, useRef, useState } from "react";
import { Bot, Loader2, Send, X, Sparkles, MessageCircle } from "lucide-react";
import ReactMarkdown from "react-markdown";
import type { ReactNode } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "Suggest culture tours",
  "Best time to visit",
  "Plan a 7-day Buddhist tour",
  "Build a college group trip",
];

const GREETING =
  "Kuzuzangpo la! I am your Golden Takin Holidays planning specialist. Let me know what you envision for Bhutan, Nepal, Tibet or India (NE) — dates, group size, or interests.";

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ role: "assistant", content: GREETING }]);
  const scroller = useRef<HTMLDivElement>(null);
  const sendRef = useRef<((text: string) => void) | null>(null);

  useEffect(() => {
    const handler = (event: Event) => {
      const text = (event as CustomEvent<string>).detail;
      setOpen(true);
      if (typeof text === "string" && text.trim()) void sendRef.current?.(text);
    };
    window.addEventListener("gth:ask-assistant", handler);
    return () => window.removeEventListener("gth:ask-assistant", handler);
  }, []);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy, open]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    const next: Msg[] = [...messages, { role: "user", content: question }];
    setMessages(next);
    setInput("");
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-16) }),
      });
      if (!res.ok || !res.body) {
        const detail =
          res.status === 429
            ? "Too many requests — please try again in a moment."
            : res.status === 402
            ? "The assistant is temporarily out of credits. Please use WhatsApp or the contact form."
            : "Sorry, I couldn't reach the assistant. Please try the contact page or WhatsApp.";
        setMessages([...next, { role: "assistant", content: detail }]);
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      setMessages([...next, { role: "assistant", content: "" }]);
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages([...next, { role: "assistant", content: acc }]);
      }
    } catch {
      setMessages([...next, { role: "assistant", content: "Network hiccup — please try again." }]);
    } finally {
      setBusy(false);
    }
  }

  sendRef.current = send;

  return (
    <>
      {/* Floating Pill Bottom-Right: "Ask our Himalaya specialist" */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:block">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-[rgba(20,32,27,0.12)] bg-white px-5 py-3 text-sm font-semibold text-[#14201B] shadow-lg transition-transform hover:-translate-y-0.5 hover:shadow-xl"
        >
          <span className="grid h-2 w-2 rounded-full bg-[#B98B3C]" />
          <Sparkles className="h-4 w-4 text-[#B98B3C]" />
          <span>Ask our Himalaya specialist</span>
        </button>
      </div>

      {/* Clean White Chat Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="flex h-[100dvh] w-full max-w-full sm:max-w-md flex-col bg-white shadow-2xl border-l border-[rgba(20,32,27,0.10)] animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="border-b border-[rgba(20,32,27,0.08)] p-6">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Live planning desk</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full p-1.5 text-[#5B6660] hover:bg-[#FAF8F3] hover:text-[#14201B]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <h2 className="mt-2 font-display text-2xl font-light text-[#14201B]">
                AI + Bhutan specialist
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#5B6660]">
                Start with instant routing; finish with a human-reviewed itinerary, permits, hotels and guide assignment.
              </p>
            </div>

            {/* Quick Chips */}
            <div className="flex flex-wrap gap-2 border-b border-[rgba(20,32,27,0.06)] bg-[#FAF8F3] px-6 py-3">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-full border border-[rgba(20,32,27,0.10)] bg-white px-3 py-1 text-xs text-[#14201B] transition hover:border-[#B98B3C] hover:text-[#B98B3C]"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Messages Body */}
            <div ref={scroller} className="flex-1 space-y-4 overflow-y-auto p-6">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "ml-auto bg-[#1E3B33] text-white"
                      : "bg-[#FAF8F3] text-[#14201B] border border-[rgba(20,32,27,0.06)]"
                  }`}
                >
                  {m.role === "user" ? (
                    m.content || "…"
                  ) : (
                    <ReactMarkdown
                      components={{
                        p: ({ children }: { children?: ReactNode }) => <p className="mb-2 last:mb-0">{children}</p>,
                        ul: ({ children }: { children?: ReactNode }) => <ul className="mb-2 ml-4 list-disc space-y-1 last:mb-0">{children}</ul>,
                        strong: ({ children }: { children?: ReactNode }) => <span className="font-semibold">{children}</span>,
                      }}
                    >
                      {m.content || "…"}
                    </ReactMarkdown>
                  )}
                </div>
              ))}
              {busy && (
                <div className="flex items-center gap-2 text-xs text-[#5B6660]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#B98B3C]" /> Specialist is calculating itinerary details…
                </div>
              )}
            </div>

            {/* Input & WhatsApp Talk to a human */}
            <div className="border-t border-[rgba(20,32,27,0.08)] p-4 sm:p-6 pb-[max(1rem,env(safe-area-inset-bottom,0px))] space-y-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="flex items-center gap-2 rounded-full border border-[rgba(20,32,27,0.12)] bg-[#FAF8F3] px-4 py-2 focus-within:border-[#B98B3C]"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about packages, dates, routes…"
                  className="min-w-0 flex-1 bg-transparent text-base sm:text-sm text-[#14201B] outline-none placeholder:text-[#5B6660]"
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  className="grid h-8 w-8 place-items-center rounded-full bg-[#1E3B33] text-white transition hover:bg-[#162c26] disabled:opacity-40"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>

              <a
                href="https://wa.me/918514889385?text=Hi%20Golden%20Takin%20Holidays%2C%20I%20would%20like%20to%20speak%20with%20a%20human%20specialist."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-full border border-[rgba(20,32,27,0.12)] bg-white py-2.5 text-xs font-semibold text-[#14201B] transition hover:border-emerald-600 hover:text-emerald-700"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" />
                <span>Talk to a human (WhatsApp)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
