import { createServerFn } from "@tanstack/react-start";
import { CITIES, COMPANY, DESTINATIONS, FAQS, RIDE_TYPES, quoteFare, rateLine } from "@/lib/site";

type Turn = { role: "user" | "assistant"; content: string };

const FACTS = [
  `${COMPANY.name} is ${COMPANY.legalName}, based at ${COMPANY.address}.`,
  `Phone ${COMPANY.phone}. Email ${COMPANY.email}. Drivers ${COMPANY.driversEmail}. Privacy ${COMPANY.privacyEmail}.`,
  `Live towns: ${CITIES.map((c) => `${c.name} (${c.region})`).join(", ")}.`,
  `Rides, Windhoek daytime, before demand: ${RIDE_TYPES.map((r) => `${r.name} (${r.seats} seats) ${rateLine(r)}, minimum N$${r.min}. ${r.description}`).join(" ")}`,
  `Sample Economy estimates from Independence Ave (not a locked quote): ${DESTINATIONS.map((d) => `${d.name} N$${quoteFare(RIDE_TYPES[0], d.km, d.mins)}, about ${d.mins} min, ${d.km} km`).join("; ")}. Peak about 28% more, late night about 16% more. Do not stack peak and late. Minimum applies before the multiplier.`,
  `Cash is accepted. In-app pay is also available. Minimum age 18. Support is 24/7. Trip sharing exists.`,
  `Drivers: flexible hours, weekly pay, local Windhoek support. Apply on the Drive page.`,
  `FAQ: ${FAQS.map((f) => `Q: ${f.q} A: ${f.a}`).join(" ")}`,
].join("\n");

export const askTuyeni = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    if (!input || typeof input !== "object") throw new Error("Bad request");
    const raw = (input as { messages?: unknown }).messages;
    if (!Array.isArray(raw) || raw.length === 0 || raw.length > 8) throw new Error("Bad request");
    const messages: Turn[] = raw.map((m) => {
      if (!m || typeof m !== "object") throw new Error("Bad request");
      const role = (m as { role?: string }).role;
      const content = (m as { content?: string }).content;
      if ((role !== "user" && role !== "assistant") || typeof content !== "string") {
        throw new Error("Bad request");
      }
      const text = content.trim().slice(0, 400);
      if (!text) throw new Error("Bad request");
      return { role, content: text };
    });
    if (messages[messages.length - 1]?.role !== "user") throw new Error("Bad request");
    return { messages };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "Tuyeni’s assistant is offline right now." };

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        max_tokens: 220,
        temperature: 0.3,
        messages: [
          {
            role: "system",
            content:
              "You are Tuyeni’s concierge. You answer only questions about Tuyeni: rides, classes, fares, cities, the app, driving for Tuyeni, and how to contact support. If the question is about anything else, reply with one sentence: you only answer Tuyeni questions, then give info@tuyeni.com and +264 81 741 3507. Do not answer the off-topic question. Use only the facts below. If a Tuyeni fact is missing, say so and give those contacts. Never invent app-store links, discounts, driver names, or a fare that is not in the facts. Fares are estimates, not a locked quote. 2–4 short sentences when you do answer.\n\n" +
              FACTS,
          },
          ...data.messages,
        ],
      }),
    });

    if (!res.ok) return { ok: false as const, error: "Couldn’t reach the assistant. Try again." };
    const body = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = body.choices?.[0]?.message?.content?.trim();
    if (!text) return { ok: false as const, error: "No answer came back. Try again." };
    return { ok: true as const, text };
  });
