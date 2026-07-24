export type Source = { title: string; url: string; highlight: string; publishedAt?: string; provider: "octen" | "seed" };
export type CustomerSignal = { id: string; summary: string; source: "zendesk" | "seed"; sentiment: "positive" | "request" };

export type CampaignBrief = {
  id: string;
  goal: string;
  trendThesis: string;
  evidence: Source[];
  customerSignals: CustomerSignal[];
  audienceAngle: string;
  mainDraft: string;
  variants: Record<"linkedin" | "x" | "instagram" | "reddit" | "discord", string>;
  cta: string;
  risks: string[];
  proposedMemoryChange: string;
  generatedAt: string;
  mode: "live" | "demo";
};

export type Activity = { id: string; at: string; type: "research" | "draft" | "refine" | "learn" | "publish"; message: string };
