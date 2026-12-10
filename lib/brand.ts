import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

export type MascotPose = "idle" | "wave" | "peek" | "look";

const publicDir = path.join(process.cwd(), "public");

/**
 * Public URL of a mascot pose, falling back to the idle pose (brand/README).
 * Returns null when no mascot file exists yet. Runs at build time only
 * (all pages are static).
 */
export function mascotSrc(pose: MascotPose, { fallback = true } = {}): string | null {
  for (const p of fallback && pose !== "idle" ? [pose, "idle"] : [pose]) {
    for (const ext of ["avif", "webp", "png"]) {
      const rel = `/brand/mascot-${p}.${ext}`;
      if (existsSync(path.join(publicDir, rel))) return rel;
    }
  }
  return null;
}
