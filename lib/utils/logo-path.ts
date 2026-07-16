// Client-safe: no Node APIs. Kept separate from lib/utils/logo.ts (which
// touches the filesystem) so Client Components can safely import this path
// constant without pulling `node:fs` into the browser bundle.
export const LOGO_PUBLIC_PATH = "/images/branding/rumah-kitchen-logo.png";
