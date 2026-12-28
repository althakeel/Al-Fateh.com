import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const appRoot = path.join(root, "src", "app", "[locale]");
const output = path.join(root, "src", "data", "sitemap-routes.generated.ts");

const excluded = new Set([
  "dashboard",
  "login",
  "admin",
  "api",
  "auth",
  "account",
  "preview",
  "private",
  "register",
  "checkout",
  "settings",
  "forgot-password",
  "reset-password",
]);

const routes = new Set();

function scan(directory, segments = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const name = entry.name;

      if (
        excluded.has(name.toLowerCase()) ||
        name.startsWith("[") ||
        name.startsWith("_") ||
        name.startsWith("@") ||
        name.startsWith("(.")
      ) continue;

      const isRouteGroup = name.startsWith("(") && name.endsWith(")");

      scan(
        path.join(directory, name),
        isRouteGroup ? segments : [...segments, name]
      );

      continue;
    }

    if (!/^page\.(tsx|ts|jsx|js)$/.test(entry.name)) continue;

    const source = fs.readFileSync(
      path.join(directory, entry.name),
      "utf8"
    );

    if (segments.length > 0 && (
      /noindex/i.test(source) ||
      /index\s*:\s*false/.test(source) ||
      /\b(?:permanentRedirect|redirect)\s*\(/.test(source)
    )) {
      // Review pages with conditional indexing separately.
      if (!["/blog"].includes("/" + segments.join("/"))) continue;
    }

    routes.add("/" + segments.join("/"));
  }
}

scan(appRoot);

const sorted = [...routes].sort();

const generated =
  "// Automatically generated. Do not edit manually.\n" +
  "export const staticSitemapRoutes = " +
  JSON.stringify(sorted, null, 2) +
  " as const;\n";

fs.writeFileSync(output, generated, "utf8");

console.log("\n===== AUTOMATIC STATIC SITEMAP ROUTES =====");
sorted.forEach(route => console.log(route));
console.log("Total static routes:", sorted.length);