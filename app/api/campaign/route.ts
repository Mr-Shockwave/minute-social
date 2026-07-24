import { NextResponse } from "next/server";
import { z } from "zod";
import { generateCampaign } from "@/lib/campaign";

const bodySchema = z.object({ topic: z.string().min(8).max(500), style: z.string().max(280).optional(), referenceUrl: z.string().url().max(500).optional(), existingDraft: z.string().max(4000).optional(), refinement: z.string().max(500).optional() });
export async function POST(request: Request) {
  const body = bodySchema.safeParse(await request.json());
  if (!body.success) return NextResponse.json({ error: "Please provide a topic between 8 and 500 characters." }, { status: 400 });
  return NextResponse.json(await generateCampaign(body.data));
}
