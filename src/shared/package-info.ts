import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/** Package metadata is resolved from the source file at build time and dist at runtime. */
export function packageMeta(moduleUrl: string): { name: string; version: string } {
  const here = new URL("./package.json", moduleUrl);
  const candidates = [here, new URL("../package.json", moduleUrl)];
  for (const candidate of candidates) {
    const path = fileURLToPath(candidate);
    if (!existsSync(path)) continue;
    const parsed = JSON.parse(readFileSync(path, "utf8")) as { name?: unknown; version?: unknown };
    if (typeof parsed.name === "string" && typeof parsed.version === "string") return { name: parsed.name, version: parsed.version };
  }
  throw new Error(`Cannot locate package.json from ${moduleUrl}`);
}
