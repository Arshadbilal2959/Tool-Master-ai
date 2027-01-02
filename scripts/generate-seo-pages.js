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
const stepsFor = tool => {
  const category = tool.category;
  if (category.includes("PDF")) {
    if (tool.slug === "merge-pdf") return ["Upload two or more PDF files and arrange them in the order you want.","Check the file list and remove any document you do not want to include.","Select Merge PDF, then download and check the combined document."];
    if (tool.slug === "split-pdf") return ["Upload the PDF document you want to split.","Choose the pages or page ranges you want to extract.","Run the split operation and download the resulting PDF files."];
    if (tool.slug === "compress-pdf") return ["Upload the PDF file you want to make smaller.","Choose a compression option if one is available.","Compress the document, then check its file size and page quality before downloading."];
    if (tool.slug === "pdf-word") return ["Upload a PDF that contains selectable text.","Start the PDF to Word conversion and wait for the document to be prepared.","Download the DOCX file and review its text, layout and formatting in a word processor."];
    if (tool.slug === "word-pdf") return ["Upload your Word document in a supported DOC or DOCX format.","Start the conversion to PDF.","Download the PDF and check that its pages and formatting look correct."];
    if (tool.slug === "pdf-jpg") return ["Upload the PDF document you want to turn into images.","Choose any available page or image quality options.","Convert the pages and download the resulting JPG images."];
    if (tool.slug === "jpg-pdf") return ["Upload the JPG or PNG images you want to include.","Arrange the images and set any available page options.","Create the PDF, then download and review the finished document."];
    return ["Upload the PDF file or files required by this tool.","Choose the available page, document or output options.","Run the PDF operation, then review and download the result."];
  }
  if (category.includes("Image")) return ["Upload or select an image in a supported format.","Set the output format, dimensions or other available image options.","Process the image, check its appearance and download the result."];
  if (category.includes("Calculator")) return ["Enter the figures, dates or measurements requested by the calculator.","Check the units and review any assumptions or optional settings.","Calculate the result and use it as an estimate after checking the inputs."];
  if (category.includes("SEO")) return ["Enter the page URL, website details, text or keyword requested by the tool.","Generate the SEO output and review the fields for accuracy.","Copy or download the result, then test it before adding it to a live website."];
  if (category.includes("Developer")) return ["Paste the code, structured data or value into the input field.","Choose the available formatting, conversion or validation options.","Run the tool, inspect the output and copy it into your project after checking it."];
  if (category.includes("Text")) return ["Enter or paste the text you want to process.","Choose the available text options, if the tool provides them.","Run the operation and review or copy the updated text."];
  if (category.includes("Converter")) return ["Choose the input and output units or formats.","Enter the value you want to convert.","Review the converted result and confirm the selected units or exchange rate."];
  if (category.includes("Security")) return ["Enter the text or settings requested by the security tool.","Run the local generation or checking operation.","Review the result and handle passwords or other sensitive values carefully."];
  if (category.includes("AI")) return ["Enter your prompt, text or study material as requested.","Choose any available generation or response settings.","Review the AI-generated result and verify important information before using it."];
  return ["Enter the information requested by the tool.","Choose any available options and run the operation.","Review the result and copy or download it if the tool supports that feature."];
};

const output = path.resolve("dist");
const builtRoot = fs.readFileSync(path.join(output, "index.html"), "utf8");
const appScript = builtRoot.match(/<script[^>]+src="([^"]+)"[^>]*><\/script>/)?.[0];
const appStyles = [...builtRoot.matchAll(/<link[^>]+rel="stylesheet"[^>]*>/g)].map(match => match[0]).join("\n");
if (!appScript) throw new Error("Could not find the Vite-built application script.");
for (const tool of tools) {
  const title = trim(tool.name + " | Free Online Tool - ToolMaster Pro", 60);
  const steps = stepsFor(tool);
  const freelanceCopy = tool.slug === "freelance-pricing" ? {
    description: "Estimate freelance project quotes with hourly rates, project hours, experience, complexity, delivery urgency, expenses and platform fees. Compare a practical quote before discussing the scope with your client.",
    about: "The Freelance Pricing Calculator helps freelancers plan a project quote using the estimated hours, type of service, experience level, project difficulty, delivery time, revisions, extra expenses and platform fees. It can show a quote in USD, PKR, GBP, EUR or AED; when you choose a non-USD currency, enter the exchange rate you want to use.",
    steps: [
      "Choose the freelance service and enter the number of hours you expect the work to take.",
      "Select your experience level, project difficulty, delivery time and included revisions.",
      "Review or adjust the suggested hourly rate, then add expenses and any platform fee.",
      "Choose the display currency. For a non-USD currency, enter the exchange rate in units per US dollar.",
      "Calculate the estimate and review the suggested quote before sending a proposal."
    ],
    extra: '<h2>What affects a freelance project quote?</h2><p>A useful quote considers more than the time spent working. Include the project scope, your experience, complexity, turnaround time, revisions, software or other expenses, and marketplace fees. Agree on deliverables and what counts as extra work before starting.</p><h2>Pricing guidance</h2><p>The calculator provides a planning estimate, not a guaranteed market rate or promise of client acceptance. Compare similar services in your target market and adjust the quote for your skills, portfolio, client budget and project requirements.</p><h2>Frequently asked questions</h2><h3>Does this calculator guarantee the right freelance price?</h3><p>No. It provides an estimate based on the values you enter. Actual prices vary by market, client, experience and scope.</p><h3>Can I calculate a quote in Pakistani rupees?</h3><p>Yes. Select PKR and enter the exchange rate you want the calculator to apply. Check the rate before using the estimate.</p><h3>Should I include platform fees and expenses?</h3><p>Yes. Add expected project expenses and the platform fee so your quote better reflects the amount you need to charge.</p>'
  } : null;
  const pageDescription = freelanceCopy?.description || tool.description;
  const aboutFor = tool => {
    const category = tool.category;
    if (category.includes("PDF")) return tool.name + " is an online PDF tool that helps you " + tool.description.charAt(0).toLowerCase() + tool.description.slice(1).replace(/[.]$/, "") + ". Upload a supported document, follow the options provided, and review the result before sharing or relying on it.";
    if (category.includes("Image")) return tool.name + " is an online image utility that helps you " + tool.description.toLowerCase() + " Check the image dimensions, format and visual quality after processing.";
    if (category.includes("SEO")) return tool.name + " helps with a specific website, search optimisation or marketing task: " + tool.description + " Review generated tags, files or recommendations and test them on your website before publishing.";
    if (category.includes("Calculator")) return tool.name + " is an online calculator for " + tool.description.toLowerCase() + " Enter accurate values and units, then treat the result as an estimate where real-world conditions may vary.";
    if (category.includes("Converter")) return tool.name + " is an online conversion tool for " + tool.description.toLowerCase() + " Check the selected input and output units or formats before using the converted value.";
    if (category.includes("Developer")) return tool.name + " is a browser-based developer utility designed to " + tool.description.toLowerCase() + " Review the generated or transformed output before adding it to an application or codebase.";
    if (category.includes("Text")) return tool.name + " is an online text utility that lets you " + tool.description.toLowerCase() + " Check the processed text before copying it into a document or publishing it.";
    if (category.includes("Security")) return tool.name + " is a browser-based security utility for " + tool.description.toLowerCase() + " Use the result carefully and avoid sharing sensitive information.";
    if (category.includes("AI")) return tool.name + " is an online AI-powered tool for " + tool.description.toLowerCase() + " Review generated content and verify important details before relying on the result.";
    return tool.name + " is an online utility from ToolMaster Pro that helps you " + tool.description.toLowerCase() + " Review the result before using or sharing it.";
  };
  const pageAbout = freelanceCopy?.about || aboutFor(tool);
  const pageSteps = freelanceCopy?.steps || steps;
  const extraContent = freelanceCopy?.extra || "";
  const description = trim(pageDescription + " Use " + tool.name + " online with ToolMaster Pro.", 158);
  const related = tools.filter(t => t.slug !== tool.slug && t.category === tool.category).slice(0, 5);
  const relatedHtml = related.length ? '<nav aria-label="Related tools"><h2>More tools in this category</h2><ul>' + related.map(item => '<li><a href="/' + esc(item.slug) + '">' + esc(item.name) + '</a></li>').join("") + '</ul></nav>' : "";
  const jsonLd = {"@context":"https://schema.org","@type":"WebApplication","name":tool.name,"url":SITE+"/"+tool.slug,"applicationCategory":"UtilitiesApplication","operatingSystem":"Any","description":pageDescription,"isPartOf":{"@type":"WebSite","name":"ToolMaster Pro","url":SITE+"/"}};
  const html = '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>' + esc(title) + '</title>\n<meta name="description" content="' + esc(description) + '">\n<meta name="robots" content="index,follow,max-image-preview:large">\n<link rel="canonical" href="' + SITE + '/' + tool.slug + '">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="ToolMaster Pro">\n<meta property="og:title" content="' + esc(title) + '">\n<meta property="og:description" content="' + esc(description) + '">\n<meta property="og:url" content="' + SITE + '/' + tool.slug + '">\n<meta name="twitter:card" content="summary">\n<meta name="twitter:title" content="' + esc(title) + '">\n<meta name="twitter:description" content="' + esc(description) + '">\n<link rel="icon" href="/toolmasterpro-logo.svg" type="image/svg+xml">\n<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g,"\\\\u003c") + '</script>\n<style>\nbody{margin:0;background:#f5f7fc;color:#182033;font:16px/1.7 Inter,Arial,sans-serif}\n.seo-content{max-width:1160px;margin:34px auto 64px;padding:0 24px}\n.seo-card{background:linear-gradient(135deg,#fff 0%,#fbfaff 100%);border:1px solid #e6e8f2;border-radius:22px;padding:clamp(22px,4vw,42px);box-shadow:0 18px 55px rgba(35,40,85,.07)}\n.seo-kicker{display:inline-flex;padding:6px 12px;border-radius:999px;background:#f0edff;color:#5b45dc;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}\n.seo-content h1{margin:14px 0 10px;font-size:clamp(1.8rem,4vw,2.7rem);line-height:1.15;letter-spacing:-.035em;color:#172554}\n.seo-lead{max-width:850px;margin:0;color:#64708a;font-size:1.08rem}\n.seo-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:22px}\n.seo-section{padding:22px;border:1px solid #e8eaf2;border-radius:16px;background:#fff}\n.seo-section h2,.seo-related h2{margin:0 0 12px;font-size:1.18rem;line-height:1.3;color:#26345b}\n.seo-section p{margin:0;color:#59657b}\n.seo-steps{margin:0;padding-left:22px;color:#59657b}\n.seo-steps li{padding:5px 0 5px 5px}\n.seo-action{display:inline-flex;margin-top:18px;padding:12px 18px;border-radius:12px;background:linear-gradient(135deg,#6248e8,#8a62f5);color:#fff;text-decoration:none;font-weight:750;box-shadow:0 8px 22px rgba(98,72,232,.2)}\n.seo-related{margin-top:20px;padding:22px;border:1px solid #e8eaf2;border-radius:16px;background:#fff}\n.seo-related ul{display:flex;flex-wrap:wrap;gap:10px;list-style:none;margin:0;padding:0}\n.seo-related li a{display:inline-block;padding:8px 12px;border-radius:10px;background:#f4f2ff;color:#5945c7;text-decoration:none;font-weight:650}\n.seo-footer{margin-top:22px;text-align:center;color:#7c879b;font-size:13px}\n.seo-footer a{color:#5b45dc;text-decoration:none}\n@media(max-width:700px){.seo-content{margin:22px auto 42px;padding:0 14px}.seo-card{padding:20px;border-radius:17px}.seo-grid{grid-template-columns:1fr;gap:12px}.seo-section,.seo-related{padding:18px}}\n</style>\n</head>\n<body>\n<div id="root"></div>\n' + appStyles + '\n' + appScript + '\n<section class="seo-content" aria-label="' + esc(tool.name) + ' guide">\n<div class="seo-card">\n<span class="seo-kicker">' + esc(tool.category) + ' · Tool guide</span>\n<h1>' + esc(tool.name) + '</h1>\n<p class="seo-lead">' + esc(pageDescription) + '</p>\n<div class="seo-grid">\n<section class="seo-section"><h2>About this tool</h2><p>' + esc(pageAbout) + '</p></section>\n<section class="seo-section"><h2>How to use ' + esc(tool.name) + '</h2><ol class="seo-steps">' + pageSteps.map(s => '<li>' + esc(s) + '</li>').join("") + '</ol></section>\n</div>\n' + extraContent + '\n<div class="seo-section" style="margin-top:18px"><h2>Use the online tool</h2><p>Open the interactive ' + esc(tool.name) + ' workspace above to use the tool with its supported files, text or settings.</p><a class="seo-action" href="#root">Back to the tool ↑</a></div>\n<div class="seo-related">' + relatedHtml + '</div>\n<footer class="seo-footer"><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/">ToolMaster Pro home</a></footer>\n</div>\n</section>\n</body>\n</html>';
  const pageDir = path.join(output, tool.slug);
  fs.mkdirSync(pageDir, {recursive:true});
  fs.writeFileSync(path.join(pageDir, "index.html"), html, "utf8");
}
const urls = [SITE+"/", ...tools.map(t => SITE+"/"+t.slug)];
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map((url,i) => '  <url><loc>' + url + '</loc><changefreq>' + (i===0?"weekly":"monthly") + '</changefreq><priority>' + (i===0?"1.0":"0.7") + '</priority></url>').join("\n") + '\n</urlset>\n';
fs.writeFileSync(path.join(output,"sitemap.xml"),sitemap,"utf8");
console.log("Generated " + tools.length + " tool landing pages and " + urls.length + " sitemap URLs.");
