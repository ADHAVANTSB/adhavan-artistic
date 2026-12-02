import {
  copyFileSync,
  cpSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const out = join(root, "out");
const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const textExtensions = new Set([
  ".html",
  ".js",
  ".css",
  ".json",
  ".webmanifest",
  ".txt",
  ".xml",
  ".svg",
  ".map",
]);

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "_next"), { recursive: true });
cpSync(join(root, ".next", "static"), join(out, "_next", "static"), {
  recursive: true,
});
cpSync(join(root, "public"), out, { recursive: true });

const appDir = join(root, ".next", "server", "app");
copyFileSync(join(appDir, "index.html"), join(out, "index.html"));
copyFileSync(join(appDir, "_not-found.html"), join(out, "404.html"));
copyFileSync(join(appDir, "icon.body"), join(out, "icon.png"));
copyFileSync(join(appDir, "apple-icon.body"), join(out, "apple-icon.png"));
copyFileSync(
  join(appDir, "manifest.webmanifest.body"),
  join(out, "manifest.webmanifest")
);
copyFileSync(join(appDir, "robots.txt.body"), join(out, "robots.txt"));
copyFileSync(join(appDir, "sitemap.xml.body"), join(out, "sitemap.xml"));
writeFileSync(join(out, ".nojekyll"), "");

const manifestPath = join(out, "manifest.webmanifest");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
manifest.start_url = `${base}/`;
manifest.scope = `${base}/`;
manifest.icons = [
  { src: `${base}/icon.png`, sizes: "32x32", type: "image/png" },
  { src: `${base}/apple-icon.png`, sizes: "180x180", type: "image/png" },
];
writeFileSync(manifestPath, JSON.stringify(manifest));

if (base) {
  const prefixes = ["/_next/", "/assets/", "/models/", "/projects/"];

  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const path = join(dir, entry);
      if (statSync(path).isDirectory()) {
        walk(path);
        continue;
      }
      if (!textExtensions.has(path.slice(path.lastIndexOf(".")))) continue;

      let text = readFileSync(path, "utf8");
      for (const prefix of prefixes) {
        text = text.split(prefix).join(`${base}${prefix}`);
      }
      text = text
        .replace(/\/icon\?[0-9a-z]+/gi, `${base}/icon.png`)
        .replace(/\/apple-icon\?[0-9a-z]+/gi, `${base}/apple-icon.png`)
        .replace("/manifest.webmanifest", `${base}/manifest.webmanifest`);
      writeFileSync(path, text);
    }
  };

  walk(out);
}

console.log(`Static site assembled in ${out}${base ? ` for ${base}/` : ""}`);
