// One-off migration tool: converts the legacy static site in ../html into
// Next.js App Router pages (the content between the header and the footer).
//
//   node scripts/convert-html.mjs                  -> writes app/**/page.tsx, app/not-found.tsx,
//                                                     public/assets/js/pages/*.js
//   node scripts/convert-html.mjs --check          -> reports how header/footer differ per page
//   node scripts/convert-html.mjs --dump <slug> header|footer
//
// WARNING: re-running OVERWRITES the generated page files. Once you start
// editing pages by hand, stop using this script.

import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "parse5";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "..", "html");
const CHECK = process.argv.includes("--check");

const pageFiles = readdirSync(SRC).filter((f) => f.endsWith(".html"));
const SLUGS = new Set(pageFiles.map((f) => basename(f, ".html")));

/* ------------------------------------------------------------------ */
/* Page metadata                                                       */
/* ------------------------------------------------------------------ */

// Template pages still carry the theme vendor's <title>; give them real names.
const TITLES = {
  index: null, // uses the default title from the root layout
  about: "About Us",
  "blog-details": "Blog Details",
  "blog-grid": "Blog",
  contact: "Contact Us",
  faq: "FAQ",
  gallery: "Gallery",
  "product-detail": "Product Details",
  "project-details": "Project Details",
  project: "Projects",
  "service-details": "Service Details",
  404: "Page Not Found",
};

/* ------------------------------------------------------------------ */
/* JSX emitter                                                         */
/* ------------------------------------------------------------------ */

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const INLINE = new Set([
  "a", "abbr", "b", "bdi", "bdo", "br", "button", "cite", "code", "data", "del", "dfn", "em", "i", "img", "input",
  "ins", "kbd", "label", "mark", "q", "s", "samp", "select", "small", "span", "strong", "sub", "sup", "svg",
  "textarea", "time", "u", "var", "wbr", "picture",
]);
const BOOLEAN = new Set([
  "allowfullscreen", "async", "autofocus", "autoplay", "checked", "controls", "default", "defer", "disabled",
  "formnovalidate", "hidden", "loop", "multiple", "muted", "novalidate", "open", "playsinline", "readonly",
  "required", "reversed", "selected", "itemscope",
]);
const ATTR = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", readonly: "readOnly", maxlength: "maxLength",
  minlength: "minLength", colspan: "colSpan", rowspan: "rowSpan", cellpadding: "cellPadding",
  cellspacing: "cellSpacing", frameborder: "frameBorder", allowfullscreen: "allowFullScreen",
  autocomplete: "autoComplete", autoplay: "autoPlay", autofocus: "autoFocus", playsinline: "playsInline",
  novalidate: "noValidate", formnovalidate: "formNoValidate", crossorigin: "crossOrigin", srcset: "srcSet",
  "http-equiv": "httpEquiv", "accept-charset": "acceptCharset", enctype: "encType",
  contenteditable: "contentEditable", spellcheck: "spellCheck", datetime: "dateTime", usemap: "useMap",
  referrerpolicy: "referrerPolicy", hreflang: "hrefLang", inputmode: "inputMode", itemprop: "itemProp",
  itemscope: "itemScope", itemtype: "itemType", accesskey: "accessKey", charset: "charSet",
  marginwidth: "marginWidth", marginheight: "marginHeight", "xlink:href": "xlinkHref",
  "xmlns:xlink": "xmlnsXlink", "xml:space": "xmlSpace", "xlink:title": "xlinkTitle",
};

// React types these as numbers.
const NUMERIC = new Set(["rows", "cols", "size", "span", "tabIndex", "colSpan", "rowSpan", "maxLength", "minLength"]);

const camel =(s) => s.replace(/[-:]([a-z])/g, (_, c) => c.toUpperCase());

const warnings = [];

function rewriteUrl(value) {
  const v = value.trim();
  const page = v.match(/^(?:\.\/)?([a-z0-9-]+)\.html(#.*)?$/i);
  if (page && SLUGS.has(page[1])) {
    const slug = page[1];
    return (slug === "index" ? "/" : slug === "404" ? "/404" : `/${slug}`) + (page[2] ?? "");
  }
  return v.replace(/^(?:\.\/)?assets\//, "/assets/").replace(/(^|,\s*)(?:\.\/)?assets\//g, "$1/assets/");
}

function styleObject(css) {
  const out = [];
  for (const decl of css.split(/;(?![^(]*\))/)) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    let prop = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    if (!prop || !val || prop.toLowerCase() === "enable-background") continue; // obsolete SVG property
    if (!prop.startsWith("--")) {
      prop = prop.toLowerCase();
      if (prop.startsWith("-ms-")) prop = prop.slice(1);
      prop = camel(prop.replace(/^-(webkit|moz|o)-/, (_, v) => `${v[0].toUpperCase()}${v.slice(1)}-`));
      prop = prop.replace(/^(Webkit|Moz|O)-([a-z])/, (_, v, c) => v + c.toUpperCase());
    }
    out.push(`${/^[a-zA-Z]+$/.test(prop) ? prop : JSON.stringify(prop)}: ${JSON.stringify(val.replace(/url\((['"]?)(?:\.\/)?assets\//g, "url($1/assets/"))}`);
  }
  return `{{ ${out.join(", ")} }}`;
}

function attrsToJsx(node, ctx) {
  const parts = [];
  const tag = node.tagName;
  for (const a of node.attrs) {
    let name = a.prefix ? `${a.prefix}:${a.name}` : a.name;
    let value = a.value;
    const lower = name.toLowerCase();

    if (/^on[a-z]+$/.test(lower)) {
      warnings.push(`${ctx.file}: dropped inline handler ${name}="${value}" on <${tag}>`);
      ctx.handlers.push({ tag, name, value });
      continue;
    }
    if (lower === "style") {
      parts.push(`style=${styleObject(value)}`);
      continue;
    }
    if (tag === "input" && lower === "value") name = "defaultValue";
    else if (tag === "input" && lower === "checked") { parts.push("defaultChecked"); continue; }
    else if (tag === "option" && lower === "selected") continue; // handled on <select>
    else if (lower.startsWith("data-") || lower.startsWith("aria-")) name = lower;
    else if (ATTR[lower]) name = ATTR[lower];
    else if (/[-:]/.test(name)) name = camel(name);

    if (["href", "src", "action", "poster", "srcSet"].includes(name) || lower.startsWith("data-")) {
      value = rewriteUrl(value);
    }
    if (BOOLEAN.has(lower) && (value === "" || value.toLowerCase() === lower)) {
      parts.push(name);
      continue;
    }
    if (NUMERIC.has(name) && /^\d+$/.test(value)) {
      parts.push(`${name}={${value}}`);
      continue;
    }
    parts.push(`${name}=${JSON.stringify(value)}`);
  }
  if (tag === "select") {
    const sel = findSelectedOption(node);
    if (sel != null) parts.push(`defaultValue=${JSON.stringify(sel)}`);
  }
  return parts.length ? " " + parts.join(" ") : "";
}

function findSelectedOption(select) {
  const opts = [];
  const walk = (n) => n.childNodes?.forEach((c) => (c.tagName === "option" ? opts.push(c) : walk(c)));
  walk(select);
  const sel = opts.find((o) => o.attrs.some((a) => a.name === "selected"));
  if (!sel) return null;
  const v = sel.attrs.find((a) => a.name === "value");
  return v ? v.value : textOf(sel).trim();
}

const textOf = (n) => (n.nodeName === "#text" ? n.value : (n.childNodes ?? []).map(textOf).join(""));
const isInline = (n) => n && (n.nodeName === "#text" || INLINE.has(n.tagName));
const isElem = (n) => n && n.tagName;

function emitText(text) {
  if (/[{}<>&]/.test(text)) return `{${JSON.stringify(text)}}`;
  return text;
}

function emitChildren(parent, indent, ctx, raw = false) {
  const kids = (parent.childNodes ?? []).filter((c) => c.nodeName !== "#comment" || ctx.keepComments);
  const out = [];
  kids.forEach((n, i) => {
    const prev = kids[i - 1];
    const next = kids[i + 1];
    if (n.nodeName === "#text") {
      if (raw) {
        out.push(indent + `{${JSON.stringify(n.value)}}`);
        return;
      }
      const collapsed = n.value.replace(/\s+/g, " ");
      if (collapsed === " ") {
        // Keep the gap between inline content, and between sibling <li>s (often inline-block).
        const liPair = prev?.tagName === "li" && next?.tagName === "li";
        if (prev && next && ((isInline(prev) && isInline(next)) || liPair)) out.push(indent + '{" "}');
        return;
      }
      let t = collapsed;
      const lead = t.startsWith(" ");
      const trail = t.endsWith(" ");
      t = t.trim();
      // Edge spaces matter next to inline siblings, or at the edges of an inline
      // parent (e.g. <span>/</span><a> Blog</a>). Spaces at a line start collapse anyway.
      const inlineParent = INLINE.has(parent.tagName);
      let line = "";
      if (lead && (prev ? isInline(prev) : inlineParent)) line += '{" "}';
      line += emitText(t);
      if (trail && (next ? isInline(next) : inlineParent)) line += '{" "}';
      out.push(indent + line);
      return;
    }
    if (n.nodeName === "#comment") {
      const c = n.data.replace(/\*\//g, "* /").replace(/[=\-]{3,}/g, "").replace(/\s+/g, " ").trim();
      if (c) out.push(`${indent}{/* ${c} */}`);
      return;
    }
    if (isElem(n)) out.push(emitElement(n, indent, ctx));
  });
  return out.filter(Boolean);
}

function emitElement(n, indent, ctx) {
  const tag = n.tagName;
  if (tag === "script") return ""; // collected per page in splitPage()
  if (tag === "style") {
    ctx.inlineStyles.push(textOf(n));
    return "";
  }
  const node = tag === "template" ? n.content : n;
  const attrs = attrsToJsx(n, ctx);
  if (n.attrs.some((a) => a.name === "onclick" && /history\.back/.test(a.value))) {
    const kids = emitChildren(node, indent + "  ", ctx).join("\n");
    return `${indent}<BackButton${attrs}>\n${kids}\n${indent}</BackButton>`;
  }
  if (tag === "textarea") {
    const val = textOf(n);
    return `${indent}<textarea${attrs}${val ? ` defaultValue=${JSON.stringify(val)}` : ""} />`;
  }
  if (VOID.has(tag)) return `${indent}<${tag}${attrs} />`;
  const children = emitChildren(node, indent + "  ", ctx, tag === "pre");
  if (!children.length) return `${indent}<${tag}${attrs}></${tag}>`;
  // Keep short single text children on one line.
  if (children.length === 1 && !children[0].trim().startsWith("<") && children[0].length < 100) {
    return `${indent}<${tag}${attrs}>${children[0].trim()}</${tag}>`;
  }
  return `${indent}<${tag}${attrs}>\n${children.join("\n")}\n${indent}</${tag}>`;
}

function emitNodes(nodes, indent, ctx) {
  const fake = { childNodes: nodes };
  return emitChildren(fake, indent, ctx).join("\n");
}

/* ------------------------------------------------------------------ */
/* Split each page into shell (header/footer) and content              */
/* ------------------------------------------------------------------ */

const cls = (n) => (n.attrs?.find((a) => a.name === "class")?.value ?? "").split(/\s+/);
const hasCls = (n, c) => isElem(n) && cls(n).includes(c);
const SHELL_TOP = ["loading-screen", "mobile-menu-wrapper", "sticky-header"];

function splitPage(file) {
  const html = readFileSync(join(SRC, file), "utf8");
  const doc = parse(html);
  const htmlEl = doc.childNodes.find((n) => n.tagName === "html");
  const head = htmlEl.childNodes.find((n) => n.tagName === "head");
  const body = htmlEl.childNodes.find((n) => n.tagName === "body");

  let top = body.childNodes.filter(isElem);
  let wrapped = false;
  const wrapper = top.find((n) => hasCls(n, "page-wrapper"));
  if (wrapper) {
    wrapped = true;
    const after = top.slice(top.indexOf(wrapper) + 1);
    top = [...wrapper.childNodes.filter((n) => isElem(n) || n.nodeName === "#comment"), ...after];
  }

  const header = [];
  const footer = [];
  const content = [];
  let phase = "head";
  for (const n of top) {
    if (n.tagName === "script") {
      continue; // collected separately below
    }
    if (phase === "head") {
      if (isElem(n) && (n.tagName === "header" || SHELL_TOP.some((c) => hasCls(n, c)))) {
        header.push(n);
        if (hasCls(n, "sticky-header")) phase = "content";
        continue;
      }
      if (!isElem(n)) continue;
      phase = "content";
    }
    if (phase === "content") {
      if (n.tagName === "footer") { phase = "foot"; footer.push(n); continue; }
      content.push(n);
      continue;
    }
    if (isElem(n)) footer.push(n);
  }

  const meta = {};
  for (const n of head.childNodes.filter(isElem)) {
    if (n.tagName === "title") meta.title = textOf(n).trim();
    if (n.tagName === "meta") {
      const name = n.attrs.find((a) => a.name === "name")?.value;
      const c = n.attrs.find((a) => a.name === "content")?.value;
      if (name === "description") meta.description = c;
    }
  }
  const pageCss = head.childNodes
    .filter((n) => n.tagName === "link")
    .map((n) => n.attrs.find((a) => a.name === "href")?.value)
    .filter((h) => /assets\/css\/(cura|voco|webdevelopment)\.css/.test(h));
  const bodyScripts = [];
  const inlineScripts = [];
  const collectScripts = (n) => {
    if (n.tagName === "script") {
      const s = n.attrs.find((a) => a.name === "src");
      if (s) bodyScripts.push(s.value.replace("js//", "js/"));
      else if (!header.includes(n) && textOf(n).trim()) inlineScripts.push(textOf(n).trim());
    }
    n.childNodes?.forEach(collectScripts);
  };
  collectScripts(body);

  return { file, slug: basename(file, ".html"), wrapped, header, footer, content, meta, pageCss, bodyScripts, inlineScripts };
}

const pages = pageFiles.map(splitPage);

/* ------------------------------------------------------------------ */
/* --check : compare shells across pages                               */
/* ------------------------------------------------------------------ */

const norm = (nodes) => {
  const ctx = { file: "x", handlers: [], inlineScripts: [], externalScripts: [], inlineStyles: [], keepComments: false };
  return emitNodes(nodes, "", ctx).replace(/\s+/g, " ");
};

if (process.argv.includes("--dump")) {
  const [slug, part] = process.argv.slice(process.argv.indexOf("--dump") + 1);
  console.log(norm(pages.find((x) => x.slug === slug)[part]).replace(/> </g, ">\n<"));
  process.exit(0);
}

if (CHECK) {
  for (const part of ["header", "footer"]) {
    const groups = new Map();
    for (const p of pages) {
      const key = norm(p[part]).replace(/ className="active"/g, "");
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(p.slug);
    }
    console.log(`\n${part}: ${groups.size} variant(s)`);
    let i = 0;
    for (const [k, v] of groups) console.log(`  [${i++}] len=${k.length} ${v.join(", ")}`);
  }
  for (const p of pages) {
    const extra = p.bodyScripts.filter((s) => /three|hover/.test(s));
    console.log(p.slug, p.wrapped ? "wrapped" : "", p.pageCss.join(" "), extra.join(" "));
  }
  process.exit(0);
}

/* ------------------------------------------------------------------ */
/* Write files                                                         */
/* ------------------------------------------------------------------ */

const write = (rel, text) => {
  const full = join(ROOT, rel);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, text);
};

const componentName = (slug) =>
  slug === "404" ? "NotFoundContent" : slug.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase()) + "Page";

for (const p of pages) {
  const ctx = { file: p.file, handlers: [], inlineScripts: [], externalScripts: [], inlineStyles: [], keepComments: true };
  const body = emitNodes(p.content, "      ", ctx);

  if (ctx.inlineStyles.length) warnings.push(`${p.file}: inline <style> blocks found (${ctx.inlineStyles.length})`);

  const scripts = [];
  p.inlineScripts.forEach((code, i) => {
    const name = `${p.slug}${p.inlineScripts.length > 1 ? `-${i + 1}` : ""}.js`;
    write(`public/assets/js/pages/${name}`, code + "\n");
    scripts.push(`/assets/js/pages/${name}`);
  });
  const before = p.bodyScripts.filter((s) => /three|hover\.js/.test(s)).map(rewriteUrl);

  const title = p.slug in TITLES ? TITLES[p.slug] : p.meta.title?.replace(/\s*\|\s*Aivate Technologies$/, "");
  const desc = p.meta.description && !/Inotek/.test(p.meta.description) ? p.meta.description : null;
  const footerClass = cls(p.footer.find((n) => n.tagName === "footer") ?? { attrs: [] });
  const footerAtBottom = footerClass.includes("mb-30");

  const imports = [`import SiteShell from "@/components/SiteShell";`];
  if (p.slug !== "404") imports.unshift(`import type { Metadata } from "next";`);
  if (ctx.handlers.length) imports.push(`import BackButton from "@/components/BackButton";`);

  const metaLines = [];
  if (title) metaLines.push(`  title: ${JSON.stringify(title)},`);
  if (desc) metaLines.push(`  description: ${JSON.stringify(desc)},`);

  const shellProps = [];
  if (p.wrapped) shellProps.push("wrapped");
  if (footerAtBottom) shellProps.push(`footerSpacing="bottom"`);
  if (p.pageCss.length) shellProps.push(`styles={${JSON.stringify(p.pageCss.map((h) => rewriteUrl(h)))}}`);
  if (before.length) shellProps.push(`scriptsBefore={${JSON.stringify(before)}}`);
  if (scripts.length) shellProps.push(`scriptsAfter={${JSON.stringify(scripts)}}`);

  const name = p.slug === "404" ? "NotFound" : componentName(p.slug);
  const metaBlock = `export const metadata: Metadata = {\n${metaLines.join("\n")}\n};\n\n`;
  const src = `${imports.join("\n")}

${p.slug === "404" ? "" : metaBlock}export default function ${name}() {
  return (
    <SiteShell${shellProps.length ? " " + shellProps.join(" ") : ""}>
${body}
    </SiteShell>
  );
}
`;
  const out = p.slug === "404" ? "app/not-found.tsx" : p.slug === "index" ? "app/page.tsx" : `app/${p.slug}/page.tsx`;
  write(out, src);
  console.log("wrote", out);
}

// Header/footer/scroll-to-top are NOT generated: they live in components/
// (Header.tsx, Footer.tsx) and are shared by every page via <SiteShell>.

for (const w of warnings) console.warn("WARN", w);
