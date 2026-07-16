import fs from "node:fs";
import path from "node:path";
import { LOGO_PUBLIC_PATH } from "@/lib/utils/logo-path";

export { LOGO_PUBLIC_PATH };

/** Server-only. Call from Server Components only - never import from a Client Component. */
export function hasLogoImage(): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", LOGO_PUBLIC_PATH));
  } catch {
    return false;
  }
}
