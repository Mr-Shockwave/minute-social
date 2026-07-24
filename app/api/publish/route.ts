import { NextResponse } from "next/server";
import { publishHandoff } from "@/lib/integrations";
export async function POST() { return NextResponse.json(await publishHandoff()); }
