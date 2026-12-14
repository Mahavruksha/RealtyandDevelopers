// =====================================================================================
// Rebuilds the project pages, locality pages, WhatsApp preview pictures and sitemap.xml
// from the live listings, on GitHub (see .github/workflows/build-pages.yml).
// It uses the same code as Admin > "Download project pages" (project.js), so the pages are identical.
// A page is rewritten only when its content changed, and a preview picture is redrawn only when
// the project's name, price, photo, stage or deal changed. Nothing changed = nothing is committed.
// Run it yourself (optional):  npm install @napi-rs/canvas  then  node .github/build-pages.mjs
// =====================================================================================
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { createCanvas, Image as CanvasImage } from "@napi-rs/canvas";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// ---------- A small stand-in for the browser, enough for project.js to build pages ----------
// Pictures: "/marketing_x/photo.jpg" is read from this repository; "data:" photos are decoded.
async function imageBytes(src) {
  src = String(src);
  if (src.startsWith("data:")) return Buffer.from(src.slice(src.indexOf(",") + 1), "base64");
  if (src.startsWith("/")) {
    const f = path.join(ROOT, decodeURIComponent(src.split("?")[0]));
    if (!f.startsWith(ROOT + path.sep)) throw new Error("Outside the site: " + src);
    return fs.promises.readFile(f);
  }
  throw new Error("Unsupported picture: " + src.slice(0, 60));
}
class Img extends CanvasImage {
  set src(v) {
    imageBytes(v).then(b => { super.src = b }).catch(e => this.onerror && this.onerror(e));
  }
}
// Fonts with the ₹ sign and the 📍 emoji (the browser finds these by itself; here we name them)
const SANS = process.platform === "win32" ? '"Segoe UI", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif' : '"DejaVu Sans", "Noto Color Emoji", sans-serif';
const SERIF = process.platform === "win32" ? 'Georgia, "Segoe UI Symbol", serif' : 'Georgia, "DejaVu Serif", "Noto Color Emoji", serif';
const fixFont = f => String(f).replace(/system-ui, sans-serif/g, SANS).replace(/Georgia, serif/g, SERIF);
function canvas() {
  const cv = createCanvas(1200, 630);
  const ctx = cv.getContext("2d"), proto = Object.getPrototypeOf(ctx), d = Object.getOwnPropertyDescriptor(proto, "font");
  Object.defineProperty(ctx, "font", { get: () => d.get.call(ctx), set: v => d.set.call(ctx, fixFont(v)), configurable: true });
  cv.getContext = () => ctx;
  cv.toBlob = (cb, type, q) => cv.encode("jpeg", Math.round((q || 0.8) * 100)).then(b => cb(new Blob([b], { type: "image/jpeg" })));
  return cv;
}
const store = {};
Object.assign(globalThis, {
  window: globalThis,
  Image: Img,
  location: { pathname: "/build", hash: "", search: "" },
  localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v) } },
  document: {
    readyState: "complete",
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener() {},
    createElement: t => (t === "canvas" ? canvas() : { style: {}, dataset: {}, setAttribute() {}, appendChild() {} }),
    head: { appendChild() {} },
    body: { appendChild() {} }
  }
});
if (!globalThis.navigator) globalThis.navigator = {};

// Load the site's own scripts, in the same order as the pages do
for (const f of ["firebase-config.js", "areas.js", "project.js"]) {
  vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), "utf8"), { filename: f });
}
const MVP = globalThis.MVP;
if (!MVP || !MVP.buildAll) throw new Error("project.js did not load");

// ---------- Build and write only what changed ----------
const list = await MVP.fetchAll();
if (!list.length) throw new Error("No listings came back from the database: stopping so no pages are removed.");
console.log("Listings:", list.length);

// The visit form in each page holds today's date: ignore it when comparing old and new pages
const norm = s => s.replace(/data-t="\d+"/g, "").replace(/"20\d\d-\d\d-\d\d"/g, '""');
const tag = s => (s.match(/name="mv-page" content="([^"]+)"/) || [])[1] || "";
const read = f => { try { return fs.readFileSync(path.join(ROOT, f), "utf8") } catch { return null } };

// Pictures: draw them only for projects that are new or whose name, price, photo, stage or deal changed
const FORCE = process.env.FORCE_PICTURES === "true";
const pic = p => {
  const s = MVP.pslug(p), old = read("projects/" + s + ".html");
  return FORCE || !old || tag(old) !== MVP.sig(p) || !fs.existsSync(path.join(ROOT, "projects/img/" + s + ".jpg"));
};
const files = await MVP.buildAll(list, { pic });

let pages = 0, pics = 0;
for (const f of files) {
  const dest = path.join(ROOT, f.path), buf = Buffer.from(f.data);
  if (f.path.endsWith(".html") || f.path.endsWith(".xml")) {
    const old = read(f.path);
    if (old !== null && norm(old) === norm(buf.toString("utf8"))) continue;
    pages++;
  } else pics++;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
  console.log("Updated", f.path);
}
// Remove the page and picture of any project that is no longer on the website
// (deleted in Admin, or outside the city set in areas.js)
const live = new Set(list.map(p => MVP.pslug(p)));
let gone = 0;
for (const [dir, ext] of [["projects", ".html"], ["projects/img", ".jpg"]]) {
  let names = [];
  try { names = fs.readdirSync(path.join(ROOT, dir)) } catch { continue }
  for (const n of names) {
    if (!n.endsWith(ext) || live.has(n.slice(0, -ext.length))) continue;
    fs.unlinkSync(path.join(ROOT, dir, n));
    gone++;
    console.log("Removed", dir + "/" + n);
  }
}
console.log(`Done: ${pages} page(s) and ${pics} picture(s) updated, ${gone} old file(s) removed.`);
