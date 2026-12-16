import { site } from "../data/site";

// Set by next.config.ts: "" normally, "/dipto-portfolio" on GitHub Pages
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Link to a file in public/. */
export const asset = (file: string) => `${base}/${file}`;
/** Full web address of a page or file. */
export const absolute = (file: string) => `${site.url}/${file}`;
