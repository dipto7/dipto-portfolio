import type { NextConfig } from "next";

// GitHub Pages serves the site from a sub-folder (/dipto-portfolio); the workflow sets BASE_PATH.
const basePath = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

const config: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default config;
