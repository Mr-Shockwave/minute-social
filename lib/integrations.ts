import type { CustomerSignal, Source } from "@/lib/types";

const seededSources: Source[] = [
  { provider: "seed", title: "Oakland diners seek quick, vegetable-forward lunches", url: "https://www.oaklandca.gov/", highlight: "Local lunch conversations repeatedly prioritize speed, fresh produce, and easy vegetarian options." },
  { provider: "seed", title: "Weekday lunch is a reset ritual", url: "https://www.eater.com/", highlight: "Recent food coverage frames weekday lunch as a small, restorative break rather than a rushed necessity." }
];
const seededSignals: CustomerSignal[] = [
  { id: "VT-1042", source: "seed", sentiment: "request", summary: "Could you make it easier to spot vegetarian bowls before I order?" },
  { id: "VT-1037", source: "seed", sentiment: "positive", summary: "The lemon-tahini bowl was fast enough for my short lunch break." }
];

export async function searchTrends(query: string): Promise<{ sources: Source[]; mode: "live" | "demo" }> {
  if (!process.env.OCTEN_API_KEY) return { sources: seededSources, mode: "demo" };
  try {
    const response = await fetch("https://api.octen.ai/search", { method: "POST", headers: { "content-type": "application/json", "x-api-key": process.env.OCTEN_API_KEY }, body: JSON.stringify({ query, count: 4 }), cache: "no-store" });
    if (!response.ok) throw new Error("Octen request failed");
    const json = await response.json();
    const sources = (json.data?.results ?? []).slice(0, 4).map((item: { title?: string; url?: string; highlight?: string; time_published?: string }) => ({ provider: "octen" as const, title: item.title || "Untitled result", url: item.url || "", highlight: item.highlight || "No excerpt available.", publishedAt: item.time_published }));
    return sources.length ? { sources, mode: "live" } : { sources: seededSources, mode: "demo" };
  } catch { return { sources: seededSources, mode: "demo" }; }
}

export async function getCustomerSignals(): Promise<{ signals: CustomerSignal[]; mode: "live" | "demo" }> {
  // Zendesk credentials are optional in the demo. A production adapter belongs here.
  return { signals: seededSignals, mode: "demo" };
}

export async function publishHandoff() {
  if (!process.env.COMPOSIO_API_KEY) return { status: "connection_required" as const, message: "Publishing is ready for Composio. Connect a social account to send this approved draft." };
  return { status: "ready" as const, message: "Composio connection found. Select a supported social account to finish publishing." };
}
