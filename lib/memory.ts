import { promises as fs } from "node:fs";
import path from "node:path";

const workspaceRoot = path.join(process.cwd(), "data", "memory");
const allowed = ["brand", "audience", "goals", "examples", "preferences", "learning-log"] as const;
export type MemoryFile = (typeof allowed)[number];

function filePath(workspace: string, file: MemoryFile) {
  if (!/^[a-z0-9-]+$/.test(workspace)) throw new Error("Invalid workspace");
  return path.join(workspaceRoot, workspace, `${file}.md`);
}

export async function readMemory(workspace = "verdant-table") {
  const pairs = await Promise.all(allowed.map(async (file) => [file, await fs.readFile(filePath(workspace, file), "utf8")] as const));
  return Object.fromEntries(pairs) as Record<MemoryFile, string>;
}

export async function appendLearning(lesson: string, workspace = "verdant-table") {
  const clean = lesson.replace(/[\r\n]+/g, " ").trim().slice(0, 280);
  if (!clean) throw new Error("A learning is required");
  const entry = `\n- ${new Date().toISOString().slice(0, 10)} - ${clean}\n`;
  await fs.appendFile(filePath(workspace, "learning-log"), entry, "utf8");
  await fs.appendFile(filePath(workspace, "preferences"), `\n- ${clean}\n`, "utf8");
  return clean;
}

export async function updateMemory(file: Exclude<MemoryFile, "learning-log">, content: string, workspace = "verdant-table") {
  const clean = content.trim().slice(0, 6000);
  if (!clean) throw new Error("Memory cannot be empty");
  await fs.writeFile(filePath(workspace, file), clean.endsWith("\n") ? clean : `${clean}\n`, "utf8");
}
