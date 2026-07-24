import { verify } from "node:crypto";
import { after, NextResponse } from "next/server";
import { handleDiscordCommand } from "@/lib/discord";

type DiscordPayload = { type?: number; token?: string; data?: { name?: string; options?: Array<{ name: string; value: string }> } };

function isValidDiscordRequest(raw: string, request: Request) {
  const publicKey = process.env.DISCORD_PUBLIC_KEY;
  if (!publicKey) return false;
  const timestamp = request.headers.get("x-signature-timestamp");
  const signature = request.headers.get("x-signature-ed25519");
  if (!timestamp || !signature) return false;
  const key = Buffer.concat([Buffer.from("302a300506032b6570032100", "hex"), Buffer.from(publicKey, "hex")]);
  return verify(null, Buffer.from(timestamp + raw), { key, format: "der", type: "spki" }, Buffer.from(signature, "hex"));
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (!isValidDiscordRequest(raw, request)) return NextResponse.json({ error: "Invalid Discord signature" }, { status: 401 });
  const payload = JSON.parse(raw) as DiscordPayload;
  if (payload.type === 1) return NextResponse.json({ type: 1 });
  if (payload.type === 2 && payload.token && ["campaign", "improve", "trend", "memory"].includes(payload.data?.name ?? "")) {
    after(async () => {
      try { await handleDiscordCommand(payload as Required<Pick<DiscordPayload, "token">> & DiscordPayload); }
      catch (error) { console.error("Discord command failed", error); }
    });
    return NextResponse.json({ type: 5 });
  }
  return NextResponse.json({ type: 4, data: { content: "GrowthOS does not recognize that command.", flags: 64 } });
}
