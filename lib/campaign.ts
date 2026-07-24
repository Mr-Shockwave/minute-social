import OpenAI from "openai";
import { readMemory } from "@/lib/memory";
import { getCustomerSignals, searchTrends } from "@/lib/integrations";
import type { CampaignBrief, Source } from "@/lib/types";

const platforms = ["linkedin", "x", "instagram", "reddit", "discord"] as const;
export type CampaignRequest = { topic: string; style?: string; referenceUrl?: string; existingDraft?: string; refinement?: string };

function demoCampaign(topic: string, sources: Source[], customerSignals: CampaignBrief["customerSignals"], memory: Record<string, string>): CampaignBrief {
  const vegetarianNote = memory.preferences.toLowerCase().includes("vegetarian") ? "Vegetarian by default, with protein add-ons if you want them." : "Build your bowl your way.";
  const mainDraft = `Your midday reset is already on the table. Our charred broccoli bowl brings herby rice, crisp seasonal vegetables, and lemon-tahini together in ten calm minutes. ${vegetarianNote} Stop by Verdant Table this week for a brighter lunch break.`;
  return { id: crypto.randomUUID(), goal: topic, mode: "demo", generatedAt: new Date().toISOString(), evidence: sources, customerSignals,
    trendThesis: "Quick, produce-forward lunches are resonating because diners want an energizing weekday reset without a long decision or wait.",
    audienceAngle: "Speak to Oakland workers who want a satisfying vegetarian-default lunch that still fits a short break.", mainDraft,
    variants: {
      linkedin: `A better workday can start with lunch. ${mainDraft}`,
      x: "Oakland lunch reset: charred broccoli, herby rice, and lemon-tahini, ready in ten. Vegetarian by default.",
      instagram: "Charred broccoli. Herby rice. Lemon-tahini. A brighter lunch break, ready in ten. Vegetarian by default. #OaklandEats #LunchReset",
      reddit: "Oakland lunch question: where do you go when you want something fast but still full of vegetables? We made our charred broccoli bowl for that weekday moment: vegetarian by default, ready in ten.",
      discord: "Your weekday lunch reset: charred broccoli, herby rice, seasonal crunch, and lemon-tahini, ready in ten. Vegetarian by default."
    },
    cta: "Try the charred broccoli bowl at Verdant Table this weekday lunch.",
    risks: ["Do not claim a city-wide trend without citing the sources.", "Keep availability language accurate for the day of posting."],
    proposedMemoryChange: "For weekday lunch campaigns, foreground vegetarian-default clarity and ten-minute convenience." };
}

export async function generateCampaign(request: CampaignRequest): Promise<CampaignBrief> {
  const [memory, trend, customers] = await Promise.all([readMemory(), searchTrends(`${request.topic} Oakland restaurant lunch trends`), getCustomerSignals()]);
  if (!process.env.OPENAI_API_KEY) return demoCampaign(request.topic, trend.sources, customers.signals, memory);
  const schema = { type: "object", additionalProperties: false, required: ["trendThesis", "audienceAngle", "mainDraft", "variants", "cta", "risks", "proposedMemoryChange"], properties: {
    trendThesis: { type: "string" }, audienceAngle: { type: "string" }, mainDraft: { type: "string" }, cta: { type: "string" }, proposedMemoryChange: { type: "string" }, risks: { type: "array", items: { type: "string" } },
    variants: { type: "object", additionalProperties: false, required: [...platforms], properties: Object.fromEntries(platforms.map((platform) => [platform, { type: "string" }])) }
  } };
  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await (client.responses.create as unknown as (args: unknown) => Promise<{ output_text: string }>)({
      model: "gpt-5.6",
      input: `You are GrowthOS, a careful local restaurant campaign strategist. Create one brand-safe campaign. Return only JSON matching the schema.\nTopic: ${request.topic}\nOptional style: ${request.style ?? "Use brand memory"}\nReference URL: ${request.referenceUrl ?? "none"}\nExisting draft: ${request.existingDraft ?? "none"}\nRefinement: ${request.refinement ?? "none"}\nBrand memory:\n${memory.brand}\n${memory.audience}\n${memory.goals}\n${memory.preferences}\n\nTrend evidence:\n${JSON.stringify(trend.sources)}\nCustomer signals:\n${JSON.stringify(customers.signals)}`,
      text: { format: { type: "json_schema", name: "campaign_brief", strict: true, schema } }
    });
    const parsed = JSON.parse(response.output_text) as Omit<CampaignBrief, "id" | "goal" | "mode" | "generatedAt" | "evidence" | "customerSignals">;
    return { ...parsed, id: crypto.randomUUID(), goal: request.topic, mode: trend.mode === "live" ? "live" : "demo", generatedAt: new Date().toISOString(), evidence: trend.sources, customerSignals: customers.signals };
  } catch { return demoCampaign(request.topic, trend.sources, customers.signals, memory); }
}
