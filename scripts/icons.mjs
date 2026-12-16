// Creates PNG icons from public/favicon.svg. Run: npm run icons
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const p = (rel) => fileURLToPath(new URL(rel, import.meta.url));
const icons = [
  ["favicon-32.png", 32],
  ["apple-touch-icon.png", 180],
  ["icon-512.png", 512],
];
for (const [file, size] of icons) {
  await sharp(p("../public/favicon.svg"), { density: 600 }).resize(size, size).png().toFile(p(`../public/${file}`));
  console.log("wrote", file);
}
