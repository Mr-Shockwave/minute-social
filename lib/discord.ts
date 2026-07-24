import { appendLearning, readMemory } from "@/lib/memory";
import { generateCampaign } from "@/lib/campaign";
import { searchTrends } from "@/lib/integrations";

type DiscordOption = { name: string; value: string };
type DiscordInteraction = { token: string; data?: { name?: string; options?: DiscordOption[] } };

function option(options: DiscordOption[] | undefined, name: string) {
  return options?.find((item) => item.name === name)?.value;
}

async function editOriginal(token: string, body: Record<string, unknown>) {
  const applicationId = process.env.DISCORD_APPLICATION_ID;
  if (!applicationId) throw new Error("DISCORD_APPLICATION_ID is missing");
  const response = await fetch(`https://discord.com/api/v10/webhooks/${applicationId}/${token}/messages/@original`, {
    method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(body)
  });
  if (!response.ok) throw new Error(`Discord follow-up failed (${response.status})`);
}

function campaignMessage(campaign: Awaited<ReturnType<typeof generateCampaign>>) {
  const source = campaign.evidence[0];
  const signal = campaign.customerSignals[0];
  const content = [
    "**GrowthOS campaign ready**",
    `**Why now:** ${campaign.trendThesis}`,
    `**Customer signal:** ${signal?.summary ?? "No customer signal available."}`,
    `**Instagram draft:** ${campaign.variants.instagram}`,
    `**X draft:** ${campaign.variants.x}`,
    `**Source:** ${source?.title ?? "No source"} - ${source?.url ?? ""}`,
    `**Memory proposal:** ${campaign.proposedMemoryChange}`
  ].join("\n\n").slice(0, 1900);
  return { content, components: source?.url ? [{ type: 1, components: [{ type: 2, style: 5, label: "Open Octen source", url: source.url }] }] : [] };
}

export async function handleDiscordCommand(interaction: DiscordInteraction) {
  const name = interaction.data?.name;
  const options = interaction.data?.options;
  if (name === "memory") {
    const memory = await readMemory();
    await editOriginal(interaction.token, { content: `**GrowthOS remembers**\n${memory.preferences.slice(0, 1600)}` });
    return;
  }
  if (name === "trend") {
    const topic = option(options, "topic") ?? "Oakland vegetarian weekday lunch";
    const result = await searchTrends(topic);
    const content = [`**Trend report: ${topic}**`, ...result.sources.map((source, index) => `${index + 1}. [${source.title}](${source.url})\n${source.highlight}`)].join("\n\n").slice(0, 1900);
    await editOriginal(interaction.token, { content });
    return;
  }
  const topic = option(options, "topic") ?? "Oakland vegetarian weekday lunch";
  const refinement = name === "improve" ? option(options, "feedback") : undefined;
  const campaign = await generateCampaign({ topic, style: option(options, "style"), referenceUrl: option(options, "reference_url"), refinement });
  if (refinement) await appendLearning(refinement);
  await editOriginal(interaction.token, campaignMessage(campaign));
}
