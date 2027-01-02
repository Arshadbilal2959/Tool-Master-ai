import fs from "node:fs";
import path from "node:path";

const SITE = "https://tool-master-ai.vercel.app";
const source = fs.readFileSync("src/main.jsx", "utf8");
const start = source.indexOf("const tools = [");
const end = source.indexOf("\n];", start);
if (start < 0 || end < 0) throw new Error("Could not locate the tools registry.");
const registry = source.slice(start, end);
const tools = [];
const rowPattern = /^\s*\["((?:[^"\\]|\\.)*)","((?:[^"\\]|\\.)*)","((?:[^"\\]|\\.)*)","([a-z0-9-]+)"\],?\s*$/gm;
for (const match of registry.matchAll(rowPattern)) {
  tools.push({name:match[1],category:match[2],description:match[3],slug:match[4]});
}
if (!tools.length) throw new Error("No tool routes were extracted.");
if (new Set(tools.map(t => t.slug)).size !== tools.length) throw new Error("Duplicate tool slugs found.");

const esc = value => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const trim = (value, max) => {
  const s = String(value || "").replace(/\s+/g, " ").trim();
  return s.length <= max ? s : s.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
};
const stepsFor = category => {
  if (category.includes("PDF")) return ["Choose a supported PDF file.","Review the available PDF options and run the tool.","Check the result, then download the processed file."];
  if (category.includes("Image")) return ["Choose a supported image from your device.","Set the available image options if needed.","Process the image and review the downloaded result."];
  if (category.includes("Calculator")) return ["Enter the values requested by the calculator.","Check that the units and figures are correct.","Run the calculation and review the result."];
  if (category.includes("SEO")) return ["Enter the website details, text or keywords requested.","Review the generated SEO information.","Copy or download the result and verify it before publishing."];
  if (category.includes("Developer")) return ["Paste or enter the code or data in the input area.","Run the tool to format, validate or convert the input.","Review and copy or download the output."];
  return ["Open the tool and enter the requested information.","Choose any available settings and run the tool.","Review the result and copy or download it if supported."];
};

const output = path.resolve("dist");
const builtRoot = fs.readFileSync(path.join(output, "index.html"), "utf8");
const appScript = builtRoot.match(/<script[^>]+src="([^"]+)"[^>]*><\/script>/)?.[0];
const appStyles = [...builtRoot.matchAll(/<link[^>]+rel="stylesheet"[^>]*>/g)].map(match => match[0]).join("\\n");
if (!appScript) throw new Error("Could not find the Vite-built application script.");
for (const tool of tools) {
  const title = trim(tool.name + " | Free Online Tool - ToolMaster Pro", 60);
  const description = trim(tool.description + " Use the " + tool.name + " online with ToolMaster Pro. Explore this " + tool.category.toLowerCase() + " utility and complete your task in your browser.", 158);
  const steps = stepsFor(tool.category);
  const related = tools.filter(t => t.slug !== tool.slug && t.category === tool.category).slice(0, 5);
  const relatedHtml = related.length ? '<nav aria-label="Related tools"><h2>Related ' + esc(tool.category) + ' tools</h2><ul>' + related.map(item => '<li><a href="/' + esc(item.slug) + '">' + esc(item.name) + '</a></li>').join("") + '</ul></nav>' : "";
  const jsonLd = {"@context":"https://schema.org","@type":"WebApplication","name":tool.name,"url":SITE+"/"+tool.slug,"applicationCategory":"UtilitiesApplication","operatingSystem":"Any","description":tool.description,"isPartOf":{"@type":"WebSite","name":"ToolMaster Pro","url":SITE+"/"}};
  const html = '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>' + esc(title) + '</title>\n<meta name="description" content="' + esc(description) + '">\n<meta name="robots" content="index,follow,max-image-preview:large">\n<link rel="canonical" href="' + SITE + '/' + tool.slug + '">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="ToolMaster Pro">\n<meta property="og:title" content="' + esc(title) + '">\n<meta property="og:description" content="' + esc(description) + '">\n<meta property="og:url" content="' + SITE + '/' + tool.slug + '">\n<meta name="twitter:card" content="summary">\n<meta name="twitter:title" content="' + esc(title) + '">\n<meta name="twitter:description" content="' + esc(description) + '">\n<link rel="icon" href="/toolmasterpro-logo.svg" type="image/svg+xml">\n<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g,"\\\\u003c") + '</script>\n<style>body{margin:0;background:#f8f9fc;color:#182033;font:16px/1.7 Inter,Arial,sans-serif}main{max-width:960px;margin:36px auto;padding:30px;background:#fff;border:1px solid #e6e9f0;border-radius:18px}a{color:#5b45dc}h1,h2{line-height:1.25;color:#172554}h1{font-size:2rem}li{margin:.35rem 0}.brand{font-weight:800;color:#5b45dc;text-decoration:none}.action{display:inline-block;margin-top:12px;padding:10px 16px;border-radius:9px;background:#5b45dc;color:#fff;text-decoration:none}@media(max-width:640px){main{margin:12px;padding:20px;border-radius:12px}h1{font-size:1.6rem}}</style>\n</head>\n<body>\n<main>\n<a class="brand" href="/">ToolMaster Pro</a>\n<p><small>' + esc(tool.category) + '</small></p>\n<h1>' + esc(tool.name) + '</h1>\n<p>' + esc(tool.description) + '</p>\n<h2>About this tool</h2>\n<p>' + esc(tool.name) + ' is part of the ToolMaster Pro collection of browser-based ' + esc(tool.category.toLowerCase()) + ' utilities. It is designed to help visitors with this task: ' + esc(tool.description) + ' Review the available options in the tool before processing important information.</p>\n<h2>How to use ' + esc(tool.name) + '</h2>\n<ol>' + steps.map(s => '<li>' + esc(s) + '</li>').join("") + '</ol>\n<h2>Use the online tool</h2>\n<p>Open the interactive ' + esc(tool.name) + ' workspace to enter your information and use the available features.</p>\n<a class="action" href="/#tools">Browse ToolMaster Pro tools</a>\n' + relatedHtml + '\n<footer><p><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/">ToolMaster Pro home</a></p></footer>\n</main>\n<div id="root"></div>\n' + appStyles + '\n' + appScript + '\n</body>\n</html>';
  const pageDir = path.join(output, tool.slug);
  fs.mkdirSync(pageDir, {recursive:true});
  fs.writeFileSync(path.join(pageDir, "index.html"), html, "utf8");
}
const urls = [SITE+"/", ...tools.map(t => SITE+"/"+t.slug)];
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map((url,i) => '  <url><loc>' + url + '</loc><changefreq>' + (i===0?"weekly":"monthly") + '</changefreq><priority>' + (i===0?"1.0":"0.7") + '</priority></url>').join("\n") + '\n</urlset>\n';
fs.writeFileSync(path.join(output,"sitemap.xml"),sitemap,"utf8");
console.log("Generated " + tools.length + " tool landing pages and " + urls.length + " sitemap URLs.");
