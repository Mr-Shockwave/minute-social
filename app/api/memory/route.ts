import { NextResponse } from "next/server";
import { appendLearning, readMemory, updateMemory } from "@/lib/memory";
import { z } from "zod";

export async function GET() { return NextResponse.json(await readMemory()); }
export async function POST(request: Request) {
  const parsed = z.object({ lesson: z.string().min(3).max(280) }).safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "A short learning is required." }, { status: 400 });
  return NextResponse.json({ lesson: await appendLearning(parsed.data.lesson) });
}
export async function PUT(request: Request) {
  const parsed = z.object({ file: z.enum(["brand", "audience", "goals", "examples", "preferences"]), content: z.string().min(1).max(6000) }).safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Choose a writable memory file and valid content." }, { status: 400 });
  await updateMemory(parsed.data.file, parsed.data.content);
  return NextResponse.json({ ok: true });
}
