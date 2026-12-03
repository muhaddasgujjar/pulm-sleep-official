// One-off porting tool: converts the approved design-reference HTML into JSX and
// scoped CSS so pixel values, SVG paths and animation timings are copied, never retyped.
// Usage: node scripts/convert.mjs   (writes into scripts/out/, which is then hand-integrated)
import fs from "node:fs";
import path from "node:path";
import { parseDocument } from "htmlparser2";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const REF = path.join(ROOT, "design-reference");
const OUT = path.join(ROOT, "scripts", "out");
fs.mkdirSync(OUT, { recursive: true });

const ROUTES = {
  "Main.dc.html": "/",
  "Services.dc.html": "/services",
  "Doctors.dc.html": "/doctors",
  "Approach.dc.html": "/approach",
  "Locations.dc.html": "/locations",
  "Book.dc.html": "/book",
  "Therapy.dc.html": "/therapy",
};
const IMAGES = {
  "lungs.png": "lungs",
  "logo.png": "logo",
  "doc_hafeez.jpg": "docHafeez",
  "doc_malik.jpg": "docMalik",
  "office_hamilton.jpg": "officeHamilton",
  "office_yardley.jpg": "officeYardley",
  "xray_lungs.jpg": "xrayLungs",
};

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const SVG_TEXT = new Set(["text", "tspan", "textPath", "title", "desc"]);
const ATTR_MAP = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", autocomplete: "autoComplete",
  maxlength: "maxLength", readonly: "readOnly", "xlink:href": "xlinkHref", "xml:space": "xmlSpace",
  crossorigin: "crossOrigin", srcset: "srcSet", rowspan: "rowSpan", colspan: "colSpan",
};

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function splitDecls(style) {
  const out = []; let depth = 0, cur = "";
  for (const ch of style) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === ";" && depth === 0) { out.push(cur); cur = ""; } else cur += ch;
  }
  out.push(cur);
  return out.map((d) => d.trim()).filter(Boolean);
}

export function styleToObject(style) {
  const parts = [];
  for (const d of splitDecls(style)) {
    const i = d.indexOf(":");
    let prop = d.slice(0, i).trim(); let val = d.slice(i + 1).trim();
    val = val.replace(/url\(\.\/assets\//g, "url(/assets/");
    let key;
    if (prop.startsWith("--")) key = JSON.stringify(prop);
    else if (prop.startsWith("-webkit-")) key = "Webkit" + camel(prop.slice(8)).replace(/^./, (c) => c.toUpperCase());
    else key = camel(prop);
    parts.push(`${key}: ${JSON.stringify(val)}`);
  }
  return `{{ ${parts.join(", ")} }}`;
}

function attrName(name) {
  if (ATTR_MAP[name]) return ATTR_MAP[name];
  if (name.startsWith("aria-") || name.startsWith("data-")) return name;
  if (name.includes("-")) return camel(name);
  return name;
}

function convertAttrs(el, ctx) {
  const out = [];
  const a = el.attribs || {};
  for (const [k, v] of Object.entries(a)) {
    if (/^on/i.test(k)) continue; // drop inline handlers
    if (k === "style") { out.push(`style=${styleToObject(v)}`); continue; }
    let val = v;
    if ((k === "href" || k === "src") && val.startsWith("./assets/")) val = "/assets/" + val.slice(9);
    out.push(`${attrName(k)}=${JSON.stringify(val)}`);
  }
  return out;
}

function textNode(raw, parentName, inSvg) {
  let t = raw.replace(/\s+/g, " ");
  if (t === "") return "";
  if (t === " ") {
    if (inSvg && !SVG_TEXT.has(parentName)) return "";
    return `{" "}`;
  }
  if (/[{}<>&]/.test(t) || t.startsWith(" ") || t.endsWith(" ")) return `{${JSON.stringify(t)}}`;
  return t;
}

export function toJsx(node, depth = 0, inSvg = false, parentName = "") {
  const pad = "  ".repeat(depth);
  if (node.type === "text") {
    const t = textNode(node.data, parentName, inSvg);
    return t ? pad + t : "";
  }
  if (node.type === "comment" || node.type === "directive") return "";
  if (node.type !== "tag" && node.type !== "script" && node.type !== "style") {
    return (node.children || []).map((c) => toJsx(c, depth, inSvg, parentName)).filter(Boolean).join("\n");
  }
  const name = node.name;
  if (name === "style" || name === "link" || name === "script") return "";
  const svg = inSvg || name === "svg";
  let tag = name;
  let attrs = convertAttrs(node, {});

  // internal links -> next/link
  if (name === "a" && node.attribs?.href && ROUTES[node.attribs.href]) {
    tag = "Link";
    attrs = attrs.map((x) => (x.startsWith("href=") ? `href=${JSON.stringify(ROUTES[node.attribs.href])}` : x));
  }
  // photos -> next/image with static imports
  if (name === "img") {
    const file = (node.attribs.src || "").split("/").pop();
    const key = IMAGES[file];
    if (key) {
      tag = "Image";
      attrs = attrs.map((x) => (x.startsWith("src=") ? `src={img.${key}}` : x));
      attrs = attrs.map((x) => x.replace(/^(width|height)="(\d+)"$/, "$1={$2}"));
    }
  }

  const BLOCK = /^(div|section|article|aside|nav|footer|header|form|ul|ol|li|p|h[1-6]|svg|address|main)$/;
  const isBlock = (n) => !n || (n.type === "tag" && BLOCK.test(n.name)) || n.type === "comment";
  const children = (node.children || []).filter((c, i, arr) => {
    if (c.type !== "text" || c.data.trim() !== "") return true;
    // whitespace between two block-level siblings (or at a block edge) never renders
    const prev = arr.slice(0, i).reverse().find((x) => x.type !== "comment");
    const next = arr.slice(i + 1).find((x) => x.type !== "comment");
    return !(isBlock(prev) && isBlock(next));
  });
  const kids = children.map((c) => toJsx(c, depth + 1, svg, name)).filter(Boolean);
  const open = `${pad}<${tag}${attrs.length ? " " + attrs.join(" ") : ""}`;
  if (!kids.length || VOID.has(name)) return `${open} />`;
  return `${open}>\n${kids.join("\n")}\n${pad}</${tag}>`;
}

// ---------- CSS scoping ----------
function splitTopLevel(css) {
  // returns [{prelude, body}] for top-level blocks
  const blocks = []; let i = 0;
  while (i < css.length) {
    const open = css.indexOf("{", i);
    if (open < 0) break;
    const prelude = css.slice(i, open).trim();
    let depth = 1, j = open + 1;
    while (j < css.length && depth) { if (css[j] === "{") depth++; else if (css[j] === "}") depth--; j++; }
    blocks.push({ prelude: prelude.replace(/\/\*[\s\S]*?\*\//g, "").trim(), body: css.slice(open + 1, j - 1) });
    i = j;
  }
  return blocks;
}

export function scopeCss(css, scope, kfPrefix = "") {
  css = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const kfNames = new Set();
  if (kfPrefix) for (const m of css.matchAll(/@keyframes\s+([\w-]+)/g)) kfNames.add(m[1]);
  const renameAnims = (body) => {
    if (!kfPrefix) return body;
    return body.replace(/(animation(?:-name)?\s*:\s*)([^;}]+)/g, (m, p, v) =>
      p + v.replace(/[\w-]+/g, (w) => (kfNames.has(w) ? kfPrefix + w : w)));
  };
  const walk = (src) => splitTopLevel(src).map(({ prelude, body }) => {
    if (prelude.startsWith("@keyframes")) {
      const n = prelude.split(/\s+/)[1];
      return `@keyframes ${kfPrefix}${n}{${body}}`;
    }
    if (prelude.startsWith("@media") || prelude.startsWith("@supports")) return `${prelude}{${walk(body)}}`;
    const sels = prelude.split(",").map((s) => s.trim()).filter((s) => s !== "html" && s !== "body");
    if (!sels.length) return "";
    return `${sels.map((s) => `${scope} ${s}`).join(",")}{${renameAnims(body)}}`;
  }).filter(Boolean).join("\n");
  return walk(css);
}

// ---------- run ----------
function load(name) {
  const html = fs.readFileSync(path.join(REF, name + ".html"), "utf8");
  const style = html.match(/<style>([\s\S]*?)<\/style>/)[1];
  const doc = parseDocument(html, { lowerCaseTags: false, lowerCaseAttributeNames: false, recognizeSelfClosing: true, decodeEntities: true });
  return { html, style, doc };
}
function findAll(node, pred, acc = []) {
  if (pred(node)) acc.push(node);
  for (const c of node.children || []) findAll(c, pred, acc);
  return acc;
}
const byStyle = (frag) => (n) => n.type === "tag" && (n.attribs?.style || "").includes(frag);

const write = (f, s) => fs.writeFileSync(path.join(OUT, f), s);

// Home
{
  const { style, doc } = load("Main");
  write("home.css", scopeCss(style, ".home", "h_"));
  const stage = findAll(doc, byStyle("zoom:"))[0];
  write("Home.jsx.txt", stage.children.map((c) => toJsx(c, 2)).filter(Boolean).join("\n"));
}
// Inner pages
let wroteShared = false;
for (const name of ["Services", "Doctors", "Approach", "Locations", "Book", "Therapy"]) {
  const { style, doc } = load(name);
  const root = findAll(doc, byStyle("zoom:"))[0];
  if (!wroteShared) {
    write("inner.css", scopeCss(style, ".inner"));
    const footer = findAll(root, (n) => n.name === "footer")[0];
    write("Footer.jsx.txt", toJsx(footer, 2));
    const decor = root.children.filter((c) => c.type === "tag").slice(0, 4);
    write("Decor.jsx.txt", decor.map((c) => toJsx(c, 2)).join("\n"));
    const nav = findAll(root, (n) => n.name === "nav")[0];
    write("Nav.jsx.txt", toJsx(nav, 2));
    wroteShared = true;
  }
  const body = findAll(root, byStyle("width:1318px;margin:0 auto"))[0];
  write(`${name}.jsx.txt`, body.children.map((c) => toJsx(c, 3)).filter(Boolean).join("\n"));
}
console.log("written to", OUT);
