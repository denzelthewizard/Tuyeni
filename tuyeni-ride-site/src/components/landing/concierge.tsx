import { useState, type FormEvent } from "react";
import { askTuyeni } from "@/lib/concierge";
import { cn } from "@/lib/utils";

type Turn = { role: "user" | "assistant"; content: string };

const STARTERS = [
  "Is Tuyeni in Swakopmund?",
  "Can I pay cash?",
  "How much to Hosea Kutako?",
  "How do I drive with Tuyeni?",
];

export function Concierge() {
  const [messages, setMessages] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(text: string) {
    const prompt = text.trim();
    if (!prompt || busy) return;
    const next = [...messages, { role: "user" as const, content: prompt }].slice(-8);
    setMessages(next);
    setDraft("");
    setError("");
    setBusy(true);
    try {
      const result = await askTuyeni({ data: { messages: next } });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setMessages((prev) => [...prev, { role: "assistant" as const, content: result.text }].slice(-8));
    } catch {
      setError("Couldn’t reach the assistant. Try again.");
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(draft);
  }

  return (
    <section id="ask" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-accent">Ask Tuyeni</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Talk to the desk.
          </h2>
          <p className="mt-3 max-w-md text-base text-muted">
            A Grok concierge that only knows Tuyeni — towns, fares, cash, and how to drive.
            Estimates, not a booking.
          </p>
        </div>
        <div className="rounded-xl border border-line bg-surface">
          <div className="min-h-[220px] space-y-3 p-4 sm:p-5">
            {messages.length === 0 ? (
              <div className="flex flex-wrap gap-2">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => void send(s)}
                    className="rounded-full border border-line px-3 py-1.5 text-left text-sm text-muted transition-colors duration-150 hover:border-line-strong hover:text-fg"
                  >
                    {s}
                  </button>
                ))}
              </div>
            ) : (
              messages.map((m, i) => (
                <p
                  key={i}
                  className={cn(
                    "max-w-[92%] rounded-lg px-3 py-2 text-sm leading-relaxed",
                    m.role === "user"
                      ? "ml-auto bg-elevated text-fg"
                      : "border border-line bg-bg text-muted",
                  )}
                >
                  {m.content}
                </p>
              ))
            )}
            {busy ? <p className="text-xs text-faint">Checking…</p> : null}
            {error ? <p className="text-sm text-danger">{error}</p> : null}
          </div>
          <form onSubmit={onSubmit} className="flex gap-2 border-t border-line p-3">
            <label className="sr-only" htmlFor="ask-tuyeni">
              Ask Tuyeni
            </label>
            <input
              id="ask-tuyeni"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask about a town, a fare, or driving"
              maxLength={400}
              className="h-11 flex-1 rounded-lg border border-line bg-bg px-3 text-sm text-fg placeholder:text-faint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
              suppressHydrationWarning
            />
            <button
              type="submit"
              disabled={busy || !draft.trim()}
              className="h-11 rounded-lg bg-accent px-4 text-sm font-medium text-bg disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
