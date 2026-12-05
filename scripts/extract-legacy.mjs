// Extracts the prototype pages in design/ into Next.js app assets.
// The raw HTML/CSS/JS is preserved verbatim so the design stays identical.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const srcDir = path.join(root, "design");
const pages = ["index", "login", "register", "library", "vocab", "say", "hear"];

const routes = {
  "index.html": "/",
  "login.html": "/login",
  "register.html": "/register",
  "library.html": "/library",
  "vocab.html": "/vocab",
  "say.html": "/say",
  "hear.html": "/hear",
};

const rewriteLinks = (text) =>
  text.replace(/(href|src)="([^"]+)"/g, (match, attr, url) => {
    const clean = url.split(/[?#]/)[0];
    if (!routes[clean]) return match;
    return `${attr}="${routes[clean]}${url.slice(clean.length)}"`;
  });

fs.mkdirSync(path.join(root, "app", "styles"), { recursive: true });
fs.mkdirSync(path.join(root, "public", "legacy"), { recursive: true });
fs.mkdirSync(path.join(root, "lib", "legacy"), { recursive: true });

for (const name of pages) {
  const raw = fs.readFileSync(path.join(srcDir, `${name}.html`), "utf8");
  const title = (raw.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "Voxly").trim();

  const bodyMatch = raw.match(/<body([^>]*)>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) throw new Error(`No <body> in ${name}.html`);
  const bodyClass = bodyMatch[1].match(/class="([^"]*)"/)?.[1] ?? "";

  let inner = bodyMatch[2];
  const scripts = [];
  inner = inner.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (m, attrs, code) => {
    if (!/\bsrc=/.test(attrs)) scripts.push(code);
    return "";
  });
  inner = rewriteLinks(inner);

  // Replace expired remote placeholders with the local images we ship.
  inner = inner.replace(/<img\b[^>]*>/gi, (tag) => {
    const original = tag.match(/data-stitch-original-src="[^"]*?===([^"]+)"/);
    if (!original) return tag;
    const file = original[1].split("/").pop().replace(/\.(jpe?g|png|webp)$/i, ".svg");
    return tag.replace(/\bsrc="[^"]*"/, `src="/images/${file}"`);
  });

  const css = [...raw.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)]
    .map((m) => m[1])
    .join("\n");

  const js = rewriteLinks(scripts.join("\n"));

  fs.writeFileSync(path.join(root, "app", "styles", `${name}.css`), css);
  fs.writeFileSync(path.join(root, "public", "legacy", `${name}.js`), js);
  fs.writeFileSync(
    path.join(root, "lib", "legacy", `${name}.ts`),
    `// Generated from design/${name}.html — edit the design source, re-run scripts/extract-legacy.mjs\nexport const title = ${JSON.stringify(title)};\nexport const bodyClass = ${JSON.stringify(bodyClass)};\nexport const html = ${JSON.stringify(inner)};\n`,
  );
  console.log(`${name}: ${inner.length} chars html, ${css.length} css, ${js.length} js`);
}
