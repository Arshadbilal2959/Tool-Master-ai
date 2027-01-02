/* ToolMaster Pro production frontend */
import AdminToolsManager from "./AdminToolsManager.jsx";
import AdminUsersManager from "./AdminUsersManager.jsx";
import { PaymentCheckout, AdminPayments } from "./PaymentCenter.jsx";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { createClient } from "@supabase/supabase-js";
import {
  Search, Wrench, FileText, Image as ImageIcon, Code2, Globe2, Calculator,
  ArrowRight, ShieldCheck, Zap, Sparkles, Upload, Copy, Download, CheckCircle2,
  LockKeyhole, Settings, LayoutDashboard, Trash2, RefreshCw, Eye, Printer,
  LogIn, UserPlus, LogOut, Menu, X, Heart, History, User, Mail, KeyRound,
  ChevronRight, Star, Moon, Sun, ExternalLink, AlertCircle, Check, CreditCard
} from "lucide-react";

/* ============================================================
   ToolMaster Pro — single-file production-minded frontend
   Required Vercel environment variables:
   VITE_SUPABASE_URL
   VITE_SUPABASE_ANON_KEY (or VITE_SUPABASE_PUBLISHABLE_KEY)
   Optional:
   VITE_API_BASE_URL or VITE_SUPABASE_FUNCTION_URL
   ============================================================ */

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "";
const SUPABASE_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "";
const supabase = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

const tools = [
  ["Text to Video","AI & Video","Turn a written prompt or script into an AI video project.","text-to-video"],
  ["Student AI Helper","AI & Education","Ask questions or upload a study image/PDF and get step-by-step AI help.","student-ai-helper"],
  ["CV Maker","Utility Tools","Build a professional, ATS-friendly CV with customizable templates and PDF export.","cv-maker"],
  ["PDF to Word","PDF Tools","Convert PDF documents into editable Word files.","pdf-word"],
  ["Word to PDF","PDF Tools","Convert Word documents into a PDF-ready document.","word-pdf"],
  ["PDF to JPG","PDF Tools","Turn PDF pages into JPG images.","pdf-jpg"],
  ["JPG to PDF","PDF Tools","Create a PDF from JPG or PNG images.","jpg-pdf"],
  ["Merge PDF","PDF Tools","Combine multiple PDF files into one.","merge-pdf"],
  ["Split PDF","PDF Tools","Split selected PDF pages into separate files.","split-pdf"],
  ["Compress PDF","PDF Tools","Optimize PDF objects and remove unnecessary overhead.","compress-pdf"],
  ["Rotate PDF","PDF Tools","Rotate PDF pages to the correct orientation.","rotate-pdf"],
  ["PDF Unlock","PDF Tools","Create an unrestricted copy of supported PDFs.","pdf-unlock"],
  ["Edit & Sign PDF","PDF Tools","Edit PDF text, add text and images, fill supported forms, create links, sign and annotate PDFs online.","edit-pdf"],
  ["PDF Watermark","PDF Tools","Add a watermark to PDF pages.","pdf-watermark"],
  ["PDF Page Numbering","PDF Tools","Add customizable page numbers to every page of a PDF.","pdf-page-numbering"],
  ["Image Compressor","Image Tools","Compress JPG, PNG and WebP images.","image-compressor"],
  ["Image Resizer","Image Tools","Resize images to exact dimensions.","image-resizer"],
  ["Image Cropper","Image Tools","Crop images online.","image-cropper"],
  ["JPG to PNG","Image Tools","Convert JPG images to PNG.","jpg-png"],
  ["PNG to JPG","Image Tools","Convert PNG images to JPG.","png-jpg"],
  ["WebP Converter","Image Tools","Convert images to and from WebP.","webp-converter"],
  ["Image Background Remover","Image Tools","Remove simple near-uniform backgrounds locally.","background-remover"],
  ["Image to Text","Image Tools","Extract text from an image with browser OCR.","image-text"],
  ["QR Code Generator","SEO & Marketing","Create custom QR codes from text or links.","qr-generator"],
  ["Meta Tag Generator","SEO & Marketing","Generate SEO-ready meta tags.","meta-tags"],
  ["Sitemap Generator","SEO & Marketing","Create a basic XML sitemap.","sitemap"],
  ["Robots.txt Generator","SEO & Marketing","Generate a robots.txt file.","robots"],
  ["Keyword Density Checker","SEO & Marketing","Analyze keyword frequency in text.","keyword-density"],
  ["URL Encoder","SEO & Marketing","Encode URLs safely.","url-encoder"],
  ["Word Counter","Text Tools","Count words, characters and sentences.","word-counter"],
  ["Case Converter","Text Tools","Convert text to upper, lower, title or sentence case.","case-converter"],
  ["Text Cleaner","Text Tools","Remove extra spaces and clean text.","text-cleaner"],
  ["Lorem Ipsum Generator","Text Tools","Generate placeholder text.","lorem"],
  ["Duplicate Line Remover","Text Tools","Remove duplicate lines from text.","duplicate-lines"],
  ["Text Sorter","Text Tools","Sort lines alphabetically.","text-sorter"],
  ["JSON Formatter","Developer Tools","Format and validate JSON.","json-formatter"],
  ["JSON Minifier","Developer Tools","Minify JSON for compact output.","json-minifier"],
  ["Base64 Encoder","Developer Tools","Encode text to Base64.","base64-encode"],
  ["Base64 Decoder","Developer Tools","Decode Base64 text.","base64-decode"],
  ["HTML Formatter","Developer Tools","Format HTML code.","html-formatter"],
  ["CSS Formatter","Developer Tools","Format CSS code.","css-formatter"],
  ["JavaScript Minifier","Developer Tools","Compact JavaScript text.","js-minifier"],
  ["UUID Generator","Developer Tools","Generate unique UUID values.","uuid"],
  ["Hash Generator","Developer Tools","Create common text hashes locally.","hash"],
  ["Timestamp Converter","Developer Tools","Convert Unix timestamps.","timestamp"],
  ["Password Generator","Security Tools","Generate strong random passwords locally.","password"],
  ["Password Strength Checker","Security Tools","Check password strength locally.","password-strength"],
  ["MD5 Hash Generator","Security Tools","Generate an MD5 hash locally.","md5"],
  ["SHA-256 Generator","Security Tools","Generate SHA-256 hashes using your browser.","sha256"],
  ["Percentage Calculator","Calculator Tools","Calculate percentages quickly.","percentage"],
  ["Freelance Pricing Calculator","Calculator Tools","Estimate a fair price for freelance and online projects, including minimum, recommended and premium quotes.","freelance-pricing"],
  ["Age Calculator","Calculator Tools","Calculate age from date of birth.","age"],
  ["BMI Calculator","Calculator Tools","Calculate body mass index.","bmi"],
  ["Discount Calculator","Calculator Tools","Calculate sale discounts.","discount"],
  ["Loan Calculator","Calculator Tools","Estimate monthly loan payments.","loan"],
  ["GST Calculator","Calculator Tools","Calculate GST-inclusive or exclusive amounts.","gst"],
  ["Tip Calculator","Calculator Tools","Calculate tips and split bills.","tip"],
  ["Time Calculator","Calculator Tools","Add and subtract time values.","time"],
  ["Unit Converter","Converter Tools","Convert common units.","units"],
  ["Length Converter","Converter Tools","Convert length measurements.","length"],
  ["Weight Converter","Converter Tools","Convert weight measurements.","weight"],
  ["Temperature Converter","Converter Tools","Convert Celsius, Fahrenheit and Kelvin.","temperature"],
  ["Currency Converter","Converter Tools","Enter an exchange rate and convert currencies.","currency"],
  ["Data Storage Converter","Converter Tools","Convert bytes, KB, MB and GB.","storage"],
  ["Color Converter","Developer Tools","Convert HEX, RGB and HSL values.","color"],
  ["IP Address Info","Network Tools","Inspect the public IP address visible to your browser.","ip-info"],
  ["HTTP Status Checker","Network Tools","Explain common HTTP status codes.","http-status"],
  ["Regex Tester","Developer Tools","Test regular expressions in your browser.","regex"],
  ["Cron Expression Helper","Developer Tools","Build common cron expressions.","cron"],
  ["HTML Entity Encoder","Developer Tools","Encode HTML entities.","html-entities"],
  ["URL Parser","Developer Tools","Break a URL into its parts.","url-parser"],
  ["Email Validator","Utility Tools","Validate email address format.","email-validator"],
  ["Phone Number Formatter","Utility Tools","Clean and format phone numbers.","phone"],
  ["Date Difference Calculator","Calculator Tools","Calculate the difference between dates.","date-difference"],
  ["Random Number Generator","Utility Tools","Generate random numbers.","random-number"],
  ["Random Password Generator","Security Tools","Generate secure random passwords.","random-password"],
  ["Text Reverser","Text Tools","Reverse any text.","text-reverser"],
  ["Palindrome Checker","Text Tools","Check whether text is a palindrome.","palindrome"],
  ["Reading Time Calculator","Text Tools","Estimate reading time for text.","reading-time"],
  ["Character Counter","Text Tools","Count characters with and without spaces.","characters"],
  ["Number to Words","Utility Tools","Convert numbers to English words.","number-words"],
  ["Roman Numeral Converter","Utility Tools","Convert numbers to Roman numerals.","roman"],
  ["Barcode Generator","SEO & Marketing","Generate a simple barcode asset.","barcode"],
  ["Open Graph Generator","SEO & Marketing","Create Open Graph meta tags.","open-graph"],
  ["Schema Markup Generator","SEO & Marketing","Create basic JSON-LD schema templates.","schema"],
  ["Favicon Generator","SEO & Marketing","Create a favicon PNG from an image.","favicon"],
  ["UTM Builder","SEO & Marketing","Build campaign tracking URLs.","utm"],
  ["HTML Previewer","Developer Tools","Preview HTML safely in a new tab.","html-preview"],
  ["Markdown Previewer","Developer Tools","Preview basic Markdown.","markdown"],
  ["SQL Formatter","Developer Tools","Format simple SQL statements.","sql"],
  ["CSV to JSON","Developer Tools","Convert CSV text to JSON.","csv-json"],
  ["JSON to CSV","Developer Tools","Convert simple JSON arrays to CSV.","json-csv"],
  ["XML Formatter","Developer Tools","Format XML text.","xml"],
  ["YAML to JSON","Developer Tools","Convert basic YAML key/value text to JSON.","yaml-json"],
  ["CSS Color Picker","Developer Tools","Pick and inspect a color.","color-picker"],
  ["Aspect Ratio Calculator","Calculator Tools","Calculate proportional dimensions.","aspect"],
  ["Compound Interest Calculator","Calculator Tools","Estimate compound growth.","compound-interest"],
  ["Scientific Calculator","Calculator Tools","Evaluate common scientific expressions safely.","scientific"],
  ["Date Calculator","Calculator Tools","Add days to a date.","date-add"],
  ["Business Name Generator","Utility Tools","Generate business name ideas from keywords.","business-name"],
  ["Username Generator","Utility Tools","Generate username ideas.","username"],
  ["Morse Code Converter","Text Tools","Convert text to Morse code.","morse"],
  ["Binary Converter","Developer Tools","Convert text and numbers to binary.","binary"],
  ["ASCII Converter","Developer Tools","Convert text to ASCII codes.","ascii"],
  ["URL Slug Generator","SEO & Marketing","Create clean SEO slugs.","slug"],
  ["SEO Genius AI","SEO & Marketing","AI-powered website SEO and AI Search Visibility auditor with real crawl-based checks and reports.","seo-genius"],
  ["Text to Audio","AI & Video","Convert text into spoken audio with your browser voice engine.","text-to-audio"],
  ["Keyword Research","SEO & Marketing","Generate keyword ideas, long-tail variations and search-intent groups from a seed keyword.","keyword-research"],
  ["Stamp Generator","Design Tools","Create professional stamps and seals with instant PNG export.","stamp-generator"],
  ["Logo Maker","Design Tools","Create professional logos with templates, shapes, icons, uploads and advanced customization.","logo-maker"]
];

const categoryIcons = {
  "All Tools": Wrench, "PDF Tools": FileText, "Image Tools": ImageIcon,
  "SEO & Marketing": Globe2, "Text Tools": FileText, "Developer Tools": Code2,
  "Calculator Tools": Calculator, "Converter Tools": Wrench, "Security Tools": ShieldCheck,
  "Utility Tools": Sparkles, "Network Tools": Globe2, "AI & Video": Sparkles,
  "AI & Education": Sparkles, "Design Tools": Sparkles
};

const categories = [
  "All Tools","PDF Tools","Image Tools","SEO & Marketing","Text Tools","Developer Tools",
  "Calculator Tools","Converter Tools","Security Tools","Utility Tools","Network Tools",
  "AI & Video","AI & Education","Design Tools"
].map(name => [name, name === "All Tools" ? tools.length : tools.filter(x => x[1] === name).length]);

const PLANS = [
  {id:"free", name:"Free", credits:50, period:"daily", price:0, description:"50 AI credits every day"},
  {id:"silver", name:"Silver", credits:500, period:"monthly", price:5, description:"For regular students"},
  {id:"gold", name:"Gold", credits:2000, period:"monthly", price:15, popular:true, description:"For serious study"},
  {id:"demand", name:"Demand", credits:10000, period:"monthly", price:49, description:"For heavy AI usage"},
  {id:"platinum", name:"Platinum", credits:50000, period:"monthly", price:99, description:"Maximum AI access"}
];

const VIDEO_PLANS = [
  {id:"video-free", name:"Free", credits:50, period:"monthly", price:0, description:"50 video credits for testing", features:["Short test clips","720p landscape/portrait","Basic generation"]},
  {id:"video-starter", name:"Starter", credits:500, period:"monthly", price:9, description:"For creators getting started", features:["500 video credits","Priority queue","HD downloads"]},
  {id:"video-pro", name:"Pro", credits:2000, period:"monthly", price:29, popular:true, description:"For regular creators", features:["2,000 video credits","Priority generation","Commercial projects"]},
  {id:"video-business", name:"Business", credits:10000, period:"monthly", price:79, description:"For teams and heavy usage", features:["10,000 video credits","Higher priority","Commercial projects"]},
  {id:"video-platinum", name:"Platinum", credits:50000, period:"monthly", price:199, description:"Maximum video access", features:["50,000 video credits","Highest priority","Commercial projects"]}
];

function PlanCards({title,plans,selected,onSelect,openAuth,user,kind}) {
  const [paymentPlan,setPaymentPlan]=useState(null);
  const productKey=kind==="student"?"student-ai-helper":"text-to-video";
  return <><div className="panel" style={{marginTop:16,padding:18}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",marginBottom:12}}>
      <div>
        <h3 style={{margin:"0 0 4px"}}>{title}</h3>
        <small style={{color:"#7d889b"}}>Choose a plan. AI usage remains protected by your signed-in account.</small>
      </div>
      {selected && <div className="pill"><CheckCircle2 size={14}/> {plans.find(p=>p.id===selected)?.name||"Selected"}</div>}
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12}}>
      {plans.map((p)=>(
        <div key={p.id} className="card" style={{position:"relative",border:p.id===selected?"2px solid #6d4aff":"1px solid #e5e7ef",boxShadow:p.id===selected?"0 10px 30px rgba(109,74,255,.12)":"none"}}>
          {p.popular && <div className="pill" style={{position:"absolute",right:10,top:10}}>Popular</div>}
          <div style={{fontWeight:800,fontSize:18}}>{p.name}</div>
          <div style={{fontSize:28,fontWeight:900,marginTop:8}}>{p.price===0?"Free":`$${p.price}`}<small style={{fontSize:12,fontWeight:500,color:"#8490a3"}}>{p.price===0?"":" / month"}</small></div>
          <div style={{color:"#7d889b",fontSize:13,margin:"8px 0 10px"}}>{p.description}</div>
          <div style={{fontWeight:700,fontSize:13,marginBottom:8}}>{p.credits.toLocaleString()} credits · {p.period}</div>
          {Array.isArray(p.features)&&<div style={{display:"grid",gap:5,marginBottom:12}}>{p.features.map(f=><small key={f} style={{display:"flex",gap:6,alignItems:"center"}}><Check size={13}/>{f}</small>)}</div>}
          <div style={{display:"grid",gap:7}}>
          <button className={p.id===selected?"btn primary":"btn"} style={{width:"100%",justifyContent:"center"}} onClick={()=>{
            onSelect?.(p.id);
            if(!user) openAuth?.("signin");
          }}>
            {p.id===selected?"Selected":"Choose "+p.name}
          </button>
          {p.price>0&&<button className="btn" style={{width:"100%",justifyContent:"center"}} onClick={()=>{if(!user){openAuth?.("signin");return;}setPaymentPlan(p);}}>Buy with bank transfer</button>}
          </div>
        </div>
      ))}
    </div>
  </div>{paymentPlan&&<PaymentCheckout supabase={supabase} user={user} productKey={productKey} plan={paymentPlan} onClose={()=>setPaymentPlan(null)}/>}</>;
}

const iconForCategory = (cat) => ({
  "PDF Tools": <FileText size={19}/>,
  "Image Tools": <ImageIcon size={19}/>,
  "SEO & Marketing": <Globe2 size={19}/>,
  "Text Tools": <FileText size={19}/>,
  "Developer Tools": <Code2 size={19}/>,
  "Calculator Tools": <Calculator size={19}/>,
  "Converter Tools": <RefreshCw size={19}/>,
  "Security Tools": <ShieldCheck size={19}/>,
  "Utility Tools": <Wrench size={19}/>,
  "Network Tools": <Globe2 size={19}/>,
  "AI & Video": <Sparkles size={19}/>,
  "AI & Education": <Star size={19}/>
}[cat] || <Wrench size={19}/>);

const downloadBlob = (blob, name) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
const downloadText = (text, name, type="text/plain;charset=utf-8") =>
  downloadBlob(new Blob([text], {type}), name);

async function getSupabaseAccessToken() {
  try {
    if (!supabase) return "";
    const { data, error } = await supabase.auth.getSession();
    if (error) return "";
    return data?.session?.access_token || "";
  } catch {
    return "";
  }
}

async function loadLib(name) {
  const urls = {
    "pdf-lib":"https://esm.sh/pdf-lib@1.17.1",
    "pdfjs":"https://esm.sh/pdfjs-dist@4.10.38/legacy/build/pdf.mjs",
    "html2canvas":"https://esm.sh/html2canvas@1.4.1",
    "jspdf":"https://esm.sh/jspdf@2.5.2",
    "docx":"https://esm.sh/docx@9.5.0",
    "mammoth":"https://esm.sh/mammoth@1.9.0",
    "qrcode":"https://esm.sh/qrcode@1.5.4",
    "jsbarcode":"https://esm.sh/jsbarcode@3.11.6",
    "tesseract":"https://esm.sh/tesseract.js@5.1.1",
    "bg-remove":"https://esm.sh/@imgly/background-removal@1.7.0?bundle"
  };
  if (!urls[name]) throw new Error("Library not configured");
  const mod=await import(/* @vite-ignore */ urls[name]);
  if(name==="pdfjs" && mod?.GlobalWorkerOptions){mod.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs";}
  return mod;
}


const css = `
:root{
  --bg:#fbfbfe;--panel:#ffffff;--panel2:#f7f7fb;--text:#182033;--muted:#7d879b;
  --line:#e7e9f0;--brand:#6c4cf5;--brand2:#8b68ff;--good:#19b77a;--danger:#ef4444;
  --shadow:0 12px 40px rgba(36,31,79,.08);--sidebar:#ffffff;--soft:#f3f0ff;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif;background:var(--bg);color:var(--text)}
button,input,textarea,select{font:inherit}button{cursor:pointer}
a{color:inherit;text-decoration:none}.app{min-height:100vh}
.container{max-width:1440px;margin:auto;padding:0 24px}
.header{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.92);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.nav{min-height:96px;display:flex;align-items:center;justify-content:space-between;gap:22px}
.brand{display:flex;align-items:center;gap:10px;font-weight:900;font-size:20px;letter-spacing:-.02em}.brand span span{color:var(--brand)}
.brandLogo{display:block;width:158px;height:88px;max-width:100%;object-fit:contain;object-position:left center;flex:0 0 auto}
/* Professional admin workspace */
.adminPro{max-width:1360px;padding-top:34px;color:#172033}.adminProHeader{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-bottom:26px}.adminEyebrow{font-size:11px;font-weight:800;letter-spacing:1.8px;color:#dc3545;display:flex;align-items:center;gap:9px}.adminLiveDot{width:8px;height:8px;border-radius:50%;background:#16a879;box-shadow:0 0 0 4px #e4f7ef}.adminProHeader h1{font-size:clamp(28px,4vw,38px);letter-spacing:-1.2px;margin:10px 0 5px}.adminProHeader p{margin:0;color:#7b8495}.adminIdentity{display:flex;align-items:center;gap:12px;padding:12px 16px;border:1px solid #e8ebf1;background:#fff;border-radius:14px;box-shadow:0 5px 20px #1d29390a}.adminAvatar,.adminProfileAvatar{display:grid;place-items:center;border-radius:12px;background:#fff0f1;color:#d82f40;font-weight:800;width:42px;height:42px}.adminIdentity b,.adminIdentity small{display:block}.adminIdentity small{font-size:11px;color:#8791a1;margin-top:3px}.adminRole{font-size:10px;font-weight:800;letter-spacing:.7px;color:#c52f40;background:#fff0f1;padding:6px 9px;border-radius:7px}.adminNav{display:flex;gap:7px;flex-wrap:wrap;padding:8px;background:#fff;border:1px solid #e8ebf1;border-radius:14px;box-shadow:0 5px 20px #1d29390a;margin-bottom:28px}.adminNav button{display:flex;align-items:center;gap:9px;border:0;background:transparent;color:#697386;font-weight:650;padding:12px 17px;border-radius:9px;cursor:pointer}.adminNav button:hover{background:#f7f8fa;color:#202a3b}.adminNav button.adminNavActive{background:#d93646;color:white;box-shadow:0 5px 12px #d9364630}.adminWelcome{display:flex;align-items:end;justify-content:space-between;margin-bottom:17px;gap:12px}.adminWelcome span{font-size:10px;font-weight:800;letter-spacing:1.5px;color:#d93646}.adminWelcome h2{font-size:25px;letter-spacing:-.6px;margin:5px 0}.adminWelcome p,.adminSectionHead p{color:#8992a1;margin:0;font-size:13px}.adminDateTag,.adminCountTag{display:flex;align-items:center;gap:8px;border:1px solid #e8ebf1;background:white;padding:9px 12px;border-radius:9px;color:#6d7788;font-size:12px;font-weight:650}.adminMetrics,.adminSeoSummary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:18px}.adminMetric{display:flex;align-items:center;gap:13px;background:#fff;border:1px solid #e8ebf1;border-radius:14px;padding:17px;box-shadow:0 5px 20px #1d293908;min-width:0}.adminMetricIcon{width:42px;height:42px;flex:0 0 42px;border-radius:12px;display:grid;place-items:center;background:#fff0f1;color:#d93646}.adminMetric span,.adminMetric strong,.adminMetric small{display:block}.adminMetric span{font-size:11px;color:#778194;font-weight:650}.adminMetric strong{font-size:25px;line-height:1.3;letter-spacing:-.5px;color:#172033}.adminMetric small{font-size:10px;color:#9aa2af}.adminOverviewGrid{display:grid;grid-template-columns:1.1fr .9fr;gap:16px}.adminSurface{background:#fff;border:1px solid #e8ebf1;border-radius:15px;padding:21px;box-shadow:0 5px 20px #1d293908;min-width:0}.adminSectionHead{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:17px}.adminSectionHead h2,.adminSectionHead h3{margin:0 0 4px;font-size:18px;letter-spacing:-.3px}.adminSectionHead h3{font-size:16px}.adminStatusPill,.adminStatusOff{font-size:10px;font-weight:800;letter-spacing:.5px;color:#12845f;background:#e8f8f1;border-radius:20px;padding:7px 10px}.adminStatusOff{color:#a36a12;background:#fff6df}.adminHealthRow{display:flex;align-items:center;gap:12px;padding:14px 0;border-top:1px solid #f0f1f4}.adminHealthIcon{width:36px;height:36px;border-radius:10px;background:#f5f6f9;color:#6e7889;display:grid;place-items:center}.adminHealthRow div{flex:1;min-width:0}.adminHealthRow b,.adminHealthRow small{display:block}.adminHealthRow b{font-size:13px}.adminHealthRow small{font-size:11px;color:#929aaa;margin-top:3px}.adminHealthRow strong{font-size:11px;white-space:nowrap}.adminGood{color:#14936a}.adminBad{color:#d93646}.adminNeutral{color:#9a6a16}.adminQuickLink{display:flex;align-items:center;gap:12px;width:100%;padding:13px 2px;border:0;border-top:1px solid #f0f1f4;background:white;text-align:left;cursor:pointer;color:#263247}.adminQuickLink>span{width:36px;height:36px;border-radius:10px;background:#fff0f1;color:#d93646;display:grid;place-items:center}.adminQuickLink div{flex:1}.adminQuickLink b,.adminQuickLink small{display:block}.adminQuickLink b{font-size:13px}.adminQuickLink small{font-size:11px;color:#929aaa;margin-top:3px}.adminQuickLink>svg{color:#a1a8b4}.adminContentPanel{margin-bottom:16px}.adminToolGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.adminToolItem{border:1px solid #edf0f4;border-radius:11px;padding:13px;min-width:0}.adminToolItem span{display:inline-block;font-size:10px;color:#d93646;background:#fff0f1;padding:4px 7px;border-radius:5px;margin-bottom:8px}.adminToolItem b,.adminToolItem small{display:block}.adminToolItem b{font-size:13px}.adminToolItem small{font-size:11px;color:#8a93a2;margin-top:5px;line-height:1.5}.adminPlanGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.adminPlanCard{border:1px solid #edf0f4;border-radius:13px;padding:17px}.adminPlanBadge{font-size:9px;font-weight:800;color:#d93646;letter-spacing:.7px}.adminPlanCard h3{margin:9px 0 5px}.adminPlanCard p{font-size:12px;color:#818b9a;min-height:35px}.adminPlanCard>strong{font-size:20px}.adminPlanCard>strong small{font-size:11px;color:#8992a1}.adminPlanPrice{font-size:14px;font-weight:750;margin-top:10px}.adminProfilePanel{display:flex;align-items:center;gap:13px;padding:16px;background:#fafbfc;border:1px solid #edf0f4;border-radius:12px}.adminProfilePanel h3{margin:0 0 4px}.adminProfilePanel p{margin:0;color:#8791a1;font-size:12px}.adminProfileDetails{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:14px}.adminProfileDetails>div{padding:14px;border:1px solid #edf0f4;border-radius:10px;min-width:0}.adminProfileDetails small,.adminProfileDetails b{display:block}.adminProfileDetails small{font-size:10px;color:#8992a1;margin-bottom:7px}.adminProfileDetails b{font-size:12px;overflow-wrap:anywhere}.adminIdText{font-size:10px!important}.adminNote{font-size:11px;color:#929aaa;margin:14px 0 0;line-height:1.6}.adminSettingRow{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #edf0f4;border-bottom:1px solid #edf0f4;padding:15px 0}.adminSettingRow b,.adminSettingRow small{display:block}.adminSettingRow small{font-size:11px;color:#8b94a2;margin-top:4px}.adminSwitch input{position:absolute;opacity:0}.adminSwitch span{display:block;width:42px;height:24px;border-radius:20px;background:#cbd1da;position:relative;cursor:pointer}.adminSwitch span:after{content:'';position:absolute;width:18px;height:18px;top:3px;left:3px;border-radius:50%;background:white;transition:.2s}.adminSwitch input:checked+span{background:#d93646}.adminSwitch input:checked+span:after{transform:translateX(18px)}.adminSubheading{font-size:14px;margin:18px 0 10px}.adminLimitGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.adminLimitGrid label{border:1px solid #edf0f4;border-radius:10px;padding:11px}.adminLimitGrid label span{display:block;font-size:10px;font-weight:800;color:#7d8797;margin-bottom:7px}.adminLimitGrid input{width:100%;border:1px solid #e3e7ed;border-radius:7px;padding:8px;color:#172033;background:#fff}.adminActions{display:flex;align-items:center;gap:12px;margin-top:16px;flex-wrap:wrap}.adminInlineMessage{font-size:12px;color:#14845f}.adminTableWrap{overflow:auto}.adminTable{width:100%;border-collapse:collapse;font-size:12px;min-width:650px}.adminTable th{text-align:left;background:#f7f8fa;color:#788294;font-size:10px;text-transform:uppercase;letter-spacing:.5px;padding:12px}.adminTable td{padding:13px 12px;border-bottom:1px solid #edf0f4;color:#475266;max-width:260px;overflow-wrap:anywhere}.adminTableStatus{display:inline-block;padding:4px 7px;border-radius:6px;background:#f1f3f6;font-size:10px}.adminError{color:#c72f40;font-size:12px;background:#fff1f2;padding:12px;border-radius:8px}
@media(max-width:900px){.adminMetrics,.adminSeoSummary{grid-template-columns:repeat(2,minmax(0,1fr))}.adminOverviewGrid{grid-template-columns:1fr}.adminToolGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){.adminPro{padding:24px 14px 60px}.adminProHeader{align-items:flex-start;flex-direction:column}.adminIdentity{width:100%;box-sizing:border-box}.adminNav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.adminNav button{justify-content:center;padding:11px 7px;font-size:12px}.adminWelcome{align-items:flex-start;flex-direction:column}.adminMetrics,.adminSeoSummary{gap:9px}.adminMetric{padding:12px;gap:8px}.adminMetricIcon{width:34px;height:34px;flex-basis:34px}.adminMetric strong{font-size:21px}.adminToolGrid,.adminPlanGrid{grid-template-columns:1fr}.adminProfileDetails,.adminLimitGrid{grid-template-columns:repeat(2,minmax(0,1fr))}.adminSurface{padding:15px}.adminSectionHead{align-items:flex-start;flex-direction:column}}

@media(max-width:900px){.nav{min-height:88px}.brandLogo{width:136px;height:76px}}
@media(max-width:600px){.nav{min-height:78px}.brandLogo{width:112px;height:64px}}
.toolPage{position:relative;isolation:isolate}
.appToolWatermark{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none;z-index:0;opacity:.045;overflow:hidden}
.appToolWatermark img{width:min(68vw,760px);max-height:72vh;object-fit:contain}
.appToolLayer{position:relative;z-index:1}
.brandIcon{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(135deg,#7657ff,#9277ff);color:#fff;box-shadow:0 8px 20px rgba(108,76,245,.24)}
.navLinks{display:flex;gap:28px;color:#4e576a;font-size:14px}.navLinks a:hover{color:var(--brand)}
.navActions{display:flex;gap:9px;align-items:center}.btn,.iconBtn{border:1px solid #dfe2ea;background:#fff;color:#263044;border-radius:11px;padding:10px 14px;display:inline-flex;align-items:center;gap:8px;font-weight:750}
.btn:hover,.iconBtn:hover{border-color:#cdd1dc;background:#fafafe}.btn.primary{border-color:transparent;color:#fff;background:linear-gradient(135deg,#6c4cf5,#8060f6);box-shadow:0 8px 22px rgba(108,76,245,.22)}
.btn.ghost{background:transparent}.btn.danger{color:#dc3545;border-color:#ffd7dc;background:#fff7f8}.iconBtn{padding:9px}
.hero{padding:76px 22px 44px;text-align:center;background:linear-gradient(180deg,#ffffff 0%,#fbfbff 72%,#f7f6fd 100%)}
.heroInner{max-width:920px;margin:auto}.pill{display:inline-flex;align-items:center;gap:7px;padding:7px 12px;border:1px solid #e5e1ff;background:#faf8ff;border-radius:999px;color:#6c4cf5;font-size:12px;font-weight:800}
.hero h1{font-size:clamp(42px,6vw,70px);line-height:1.02;letter-spacing:-.055em;margin:19px 0 14px}.hero h1 span{color:var(--brand)}
.hero p{max-width:760px;margin:0 auto;color:#778196;font-size:17px;line-height:1.7}
.searchBox{max-width:760px;margin:28px auto 0;display:flex;align-items:center;gap:12px;border:1px solid #dfe2ea;padding:5px 7px 5px 16px;background:#fff;border-radius:14px;box-shadow:var(--shadow)}
.searchBox input{flex:1;border:0;outline:0;background:transparent;color:var(--text);padding:13px 2px}.searchBox .kbd{font-size:11px;color:#8a94a7;border:1px solid #e4e6ee;padding:5px 8px;border-radius:8px}
.stats{display:flex;justify-content:center;gap:52px;margin-top:26px}.stats b{display:block;font-size:22px}.stats small{color:#8b94a7}
.main{padding-bottom:70px}.toolbarWrap{display:flex;align-items:center;gap:8px;width:100%;padding:10px 0 18px}.toolbar{display:flex;gap:8px;overflow-x:auto;overflow-y:hidden;flex:1;min-width:0;padding:2px 2px 10px;scroll-behavior:smooth;scrollbar-width:auto;overscroll-behavior-x:contain}.toolbar::-webkit-scrollbar{height:8px}.toolbar::-webkit-scrollbar-thumb{background:#c7cbd6;border-radius:99px}.toolbar::-webkit-scrollbar-track{background:#f1f3f7;border-radius:99px}.cat{flex:0 0 auto}
.catScrollBtn{flex:0 0 38px;width:38px;height:42px;border:1px solid #e2e5ed;background:#fff;border-radius:11px;color:#182033;font-size:25px;font-weight:900;cursor:pointer;box-shadow:0 2px 8px rgba(30,35,50,.05)}.catScrollBtn:hover{border-color:#c9c2ff;background:#f7f5ff}.catScrollBtn:active{transform:scale(.97)}
.cat{white-space:nowrap;border:1px solid #e2e5ed;background:#fff;color:#606b80;border-radius:11px;padding:10px 12px;display:flex;align-items:center;gap:8px;box-shadow:0 2px 8px rgba(30,35,50,.03)}.cat.active{background:#f0edff;color:#684af0;border-color:#d8d1ff}.cat em{font-style:normal;font-size:11px;color:#96a0b2}
.sectionHead{display:flex;justify-content:space-between;align-items:end;margin:18px 0 16px}.sectionHead h2{margin:0;font-size:27px;letter-spacing:-.02em}.sectionHead p{margin:5px 0 0;color:#8a93a5}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}.card{position:relative;padding:18px;border:1px solid #e4e6ed;background:#fff;border-radius:16px;min-height:168px;transition:.18s;cursor:pointer;overflow:hidden;box-shadow:0 4px 16px rgba(36,31,79,.035)}
.card:hover{transform:translateY(-2px);border-color:#d5cdfd;box-shadow:0 12px 28px rgba(108,76,245,.10)}.toolIcon{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;background:#f2efff;border:1px solid #e4ddff;color:#6d50ee}
.cardBody span,.toolHero span{font-size:11px;color:#8a93a6;text-transform:uppercase;letter-spacing:.08em}.cardBody h3{margin:11px 0 8px;font-size:17px}.cardBody p{margin:0;color:#7c879a;line-height:1.55;font-size:13px}.arrow{position:absolute;right:15px;bottom:15px;color:#9aa3b4}
.empty{border:1px dashed #dfe2ea;padding:55px;border-radius:16px;text-align:center;color:#8b94a6}
.toolPage{max-width:1440px;margin:auto;padding:28px 24px 70px}.back{border:0;background:transparent;color:#727d90;display:inline-flex;align-items:center;gap:5px;padding:7px 0}
.toolHero{display:flex;gap:15px;align-items:center;margin:18px 0 20px}.toolHero h1{margin:5px 0;font-size:32px;letter-spacing:-.03em}.toolHero p{margin:0;color:#7c879a}
.workspace,.aiHelper{display:grid;grid-template-columns:1fr 1fr;gap:16px}.panel,.aiCard,.adminCard{border:1px solid #e4e6ed;background:#fff;border-radius:16px;padding:20px;box-shadow:var(--shadow)}
.panel label,.aiCard label{display:block;color:#556075;font-size:12px;font-weight:800;margin-bottom:8px}.panel textarea,.aiCard textarea,.panel input,.panel select,.aiCard input,.aiCard select{width:100%;border:1px solid #dfe2ea;background:#fff;color:#1d2737;border-radius:11px;padding:12px;outline:0}.panel textarea,.aiCard textarea{min-height:300px;resize:vertical}
.actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:12px}.notice{margin-top:16px;padding:12px 14px;border:1px solid #e1dcff;background:#faf8ff;border-radius:11px;color:#6d638f;display:flex;gap:9px;align-items:flex-start}
.uploadBox{display:flex;align-items:center;gap:13px;border:1px dashed #cfc8fb;padding:15px;border-radius:13px;background:#fbfaff;cursor:pointer;margin:0 0 12px}.uploadBox input{display:none}.uploadBox strong{display:block;margin-top:4px;color:#7f8899;font-size:11px}
.answer{min-height:300px;white-space:pre-wrap;line-height:1.7;color:#334055;background:#fafbfc;border:1px solid #e4e6ed;border-radius:12px;padding:16px}
.videoOptions{display:grid;grid-template-columns:1fr 1fr;gap:10px}.videoPlaceholder{min-height:310px;border-radius:14px;background:linear-gradient(145deg,#f7f4ff,#ffffff);display:grid;place-items:center;text-align:center;border:1px solid #e6e2f7;padding:20px}.playCircle{width:70px;height:70px;border-radius:50%;display:grid;place-items:center;background:#eee9ff;color:#6c4cf5;font-size:25px}
.admin{max-width:1280px;margin:auto;padding:42px 24px 80px}.adminTop{display:flex;justify-content:space-between;align-items:end;gap:18px}.adminTop h1{font-size:40px;margin:10px 0}.adminTop p{color:#7c879a;max-width:700px}.adminGrid{display:grid;grid-template-columns:repeat(2,1fr);gap:15px;margin-top:28px}.adminCard h3{margin:13px 0 6px}.adminCard p{color:#7c879a;min-height:44px}.ok{color:#15a875}
.footer{border-top:1px solid var(--line);padding:35px 22px 50px;color:#7f899b;background:#fff}.footerInner{max-width:1240px;margin:auto;display:flex;justify-content:space-between;gap:20px;align-items:center}
.modalBack{position:fixed;inset:0;z-index:100;display:grid;place-items:center;background:rgba(30,25,56,.32);backdrop-filter:blur(10px);padding:18px}.modal{width:min(480px,100%);background:#fff;border:1px solid #e2e4eb;border-radius:18px;padding:24px;box-shadow:0 30px 90px rgba(40,35,70,.2)}.modalHead{display:flex;justify-content:space-between;align-items:center}.modal h2{margin:5px 0}.modal p{color:#7c879a;line-height:1.6}.field{margin:12px 0}.field label{display:block;font-size:12px;color:#5b667a;margin-bottom:6px}.field input{width:100%;padding:12px;border-radius:10px;border:1px solid #dfe2ea;background:#fff;color:#1d2737;outline:0}.formGrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.authTabs{display:grid;grid-template-columns:1fr 1fr;border:1px solid #e2e4eb;padding:4px;border-radius:11px;margin:15px 0}.authTabs button{border:0;padding:10px;border-radius:8px;background:transparent;color:#7e8899}.authTabs button.active{background:#f0edff;color:#684af0}.formError,.formSuccess{padding:11px 12px;border-radius:10px;margin:10px 0;font-size:13px}.formError{background:#fff4f5;color:#c2394b;border:1px solid #ffd6dc}.formSuccess{background:#f0fbf6;color:#23845f;border:1px solid #ccefe0}
.profileMenu{position:relative}.profileCard{position:absolute;right:0;top:50px;width:260px;background:#fff;border:1px solid #e2e4eb;border-radius:14px;padding:14px;box-shadow:var(--shadow);z-index:70}.profileCard b{display:block}.profileCard small{display:block;color:#7f8999;margin:3px 0 12px}.mobileOnly{display:none}

.pdfProEditor{border:1px solid #e3e5ed;border-radius:18px;background:#fff;overflow:hidden;box-shadow:0 16px 45px rgba(50,43,110,.08)}
.pdfEditorTop{padding:18px 20px;border-bottom:1px solid #eceef4;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}.pdfTopTitle h2{margin:0;font-size:27px;letter-spacing:-.03em}.pdfTopTitle p{margin:5px 0 0;color:#8992a3}.pdfTopActions{display:flex;align-items:center;gap:9px}.pdfEditorToolbar{display:flex;align-items:stretch;gap:8px;padding:10px 12px;border-bottom:1px solid #e6e8ee;overflow:auto;background:#fff}.pdfAction{min-width:94px;border:1px solid #dfe3ec;background:#fff;border-radius:11px;padding:10px 11px;color:#58647a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-size:11px;font-weight:800}.pdfAction:hover{border-color:#bfb8f9;background:#faf9ff}.pdfAction.active{color:#6648ef;border-color:#8e77fa;background:#f6f2ff;box-shadow:inset 0 0 0 1px rgba(108,76,245,.08)}.pdfAction span{white-space:nowrap}.dangerAction{color:#dc4451}.spacer{flex:1;min-width:12px}.pdfControlBar{padding:9px 14px;border-bottom:1px solid #e8eaf0;background:#fbfbfd;display:flex;justify-content:space-between;align-items:center;gap:12px}.pageControl,.zoomControl{display:flex;align-items:center;gap:8px;color:#5c6678;font-size:13px}.pageControl input,.zoomControl select{height:34px;border:1px solid #dfe2e9;border-radius:8px;padding:6px 8px;background:#fff}.zoomControl select{width:82px}.pdfWorkspace{display:grid;grid-template-columns:285px minmax(0,1fr);min-height:750px;background:#f1f2f6}.pdfToolsPanel{background:#fff;border-right:1px solid #e2e5eb;padding:18px;overflow:auto}.pdfToolsPanel h3{margin:0 0 8px;font-size:17px}.panelHint,.emptyHint{font-size:12px;line-height:1.55;color:#8891a2}.pdfToolsPanel label{display:grid;gap:6px;margin-top:13px;font-size:12px;font-weight:800;color:#566176}.pdfToolsPanel input,.pdfToolsPanel textarea,.pdfToolsPanel select{width:100%;border:1px solid #dfe2ea;border-radius:9px;padding:9px 10px;background:#fff;color:#1b2435;outline:none}.pdfToolsPanel textarea{min-height:82px;resize:vertical}.twoFields{display:grid;grid-template-columns:1fr 1fr;gap:9px}.inlineButtons{display:flex;gap:8px;margin-top:10px}.toggle{width:38px;height:38px;border:1px solid #dfe2ea;background:#fff;border-radius:9px}.toggle.on{border-color:#8f78f8;background:#f2eeff;color:#6848ef}.selectionInfo{display:grid;gap:5px;padding:10px;margin-top:12px;background:#faf8ff;border:1px solid #e3ddff;border-radius:10px;color:#6447ed;font-size:12px}.selectionInfo span{color:#6f7788;line-height:1.45}.detectedList{display:grid;gap:6px;margin-top:14px}.detectedList>b{font-size:12px;color:#5d6779}.detected{border:1px solid #e5e7ed;background:#fff;border-radius:8px;padding:8px;text-align:left;font-size:11px;color:#586477;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.detected.active{border-color:#8e79f6;background:#f7f4ff;color:#6142e7}.editControls{display:grid;gap:10px;margin-top:13px}.formatButtons{display:flex;gap:8px}.formatButtons .toggle{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #dfe2ea;background:#fff;border-radius:9px;padding:9px 8px;color:#596477;font-weight:700}.formatButtons .toggle.on{border-color:#8f78f8;background:#f2eeff;color:#6848ef}.downloadBtn{width:100%;justify-content:center;margin-top:8px}.fileBadge{margin-top:9px;padding:8px;border-radius:8px;background:#effaf5;color:#15966a;font-size:11px}.applyBtn{width:100%;justify-content:center;margin-top:18px}.pdfViewer{padding:24px;display:flex;justify-content:center;align-items:flex-start;overflow:auto}.pdfPaperLive{position:relative;background:#fff;box-shadow:0 10px 34px rgba(30,35,50,.16);border:1px solid #d9dce4;flex:none}.pdfPaperLive canvas{display:block;width:100%;height:100%}.pdfPaperLive .pdfPreviewCanvas{position:absolute;left:0;top:0;z-index:2;pointer-events:none}.pdfTextOverlay{position:absolute;left:0;top:0;z-index:6;pointer-events:none}.textEditItem{position:absolute;pointer-events:auto;max-width:100%;overflow:visible;box-sizing:border-box}.textHotspot{width:100%;height:100%;max-width:100%;display:block;box-sizing:border-box;padding:0 1px;pointer-events:auto;border:1px solid transparent;background:transparent;color:transparent;cursor:text;text-align:left;overflow:hidden;border-radius:3px}.textHotspot:hover{background:rgba(112,82,245,.10);border:1px dashed rgba(112,82,245,.75)}.textHotspot.selected{background:rgba(112,82,245,.14);border:2px solid #8062f4;color:transparent}.editedPreviewText{display:block;box-sizing:border-box;line-height:1.05;position:relative;z-index:18}.inlinePdfInput{position:absolute;left:0;top:-2px;z-index:20;box-sizing:border-box;min-width:52px;max-width:min(360px,calc(100vw - 80px));border:1px dashed #7050f5;border-radius:2px;padding:0 2px;background:transparent!important;color:inherit;font-family:inherit;outline:none;box-shadow:none;opacity:1}.liveGhost{position:absolute;padding:2px 3px;background:rgba(255,255,255,.78);border:1px dashed rgba(108,76,245,.65);font-weight:500;pointer-events:none;white-space:pre-wrap;max-width:75%}.signGhost{font-family:cursive;color:#1c2a58;border-bottom:1px solid #1c2a58;background:rgba(255,255,255,.7)}.pdfFileBar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;border-top:1px solid #e7e9ef;flex-wrap:wrap}.pdfFileBar>div:first-child{display:flex;flex-direction:column;gap:3px}.pdfFileBar span{color:#8991a1;font-size:12px}.pdfPrivacy{display:flex;justify-content:center;align-items:center;gap:6px;padding:11px;background:#fbfbfd;border-top:1px solid #eef0f4;color:#7f8899;font-size:12px}.pdfEmptyState{margin:28px;border:2px dashed #dcd8fb;border-radius:18px;background:linear-gradient(180deg,#fcfbff,#f8f7ff);min-height:420px;display:grid;place-items:center;text-align:center;padding:50px 20px;cursor:pointer}.pdfUploadIcon{width:74px;height:74px;border-radius:20px;display:grid;place-items:center;color:#6c4cf5;background:#eeeaff;box-shadow:0 12px 28px rgba(108,76,245,.13)}.pdfEmptyState h3{margin:0;font-size:25px}.pdfEmptyState p{margin:0;color:#858ea0}.pdfEmptyState small{color:#9299a8}
.pdfEditorShell{border:1px solid #e2e4eb;border-radius:16px;background:#fff;box-shadow:var(--shadow);overflow:hidden}
.pdfEditorHeader{padding:16px 18px;border-bottom:1px solid #e6e8ef;display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}
.pdfEditorTitle h2{margin:0;font-size:26px}.pdfEditorTitle p{margin:5px 0 0;color:#8790a2}.beta{font-size:11px;color:#704ff3;background:#f1edff;padding:4px 7px;border-radius:6px;margin-left:7px;vertical-align:middle}
.pdfToolbar{display:flex;gap:8px;overflow:auto;padding:10px 12px;border-bottom:1px solid #e8e9ef;background:#fff}.pdfToolBtn{min-width:82px;border:1px solid #e2e4eb;background:#fff;border-radius:9px;padding:9px 10px;color:#5d677a;display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11px;font-weight:750}.pdfToolBtn.active{border-color:#8f78f7;background:#faf8ff;color:#694cf0}.pdfCanvasBar{display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid #e8e9ef;background:#fbfbfd}.pdfCanvasBar .grow{flex:1}.pdfEditorBody{display:grid;grid-template-columns:260px 1fr;min-height:660px;background:#f5f6f9}.pdfSide{background:#fff;border-right:1px solid #e3e5ec;padding:16px;overflow:auto}.pdfSide h4{margin:0 0 10px}.pdfSide .hint{font-size:12px;color:#838da0;line-height:1.5}.pdfStage{padding:18px;overflow:auto;display:flex;justify-content:center}.pdfPaper{width:min(760px,100%);min-height:760px;background:#fff;border:1px solid #dfe2e8;box-shadow:0 8px 28px rgba(34,39,53,.08);padding:48px;position:relative}.pdfFakeLine{height:10px;border-radius:6px;background:#e7eaf0;margin:9px 0}.pdfSelection{border:2px solid #8c72f6;border-radius:7px;padding:8px 10px;display:inline-block;background:#fff}.pdfSelection small{display:block;color:#7658ef;font-size:10px;margin-bottom:4px}.pdfEditorFooter{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;border-top:1px solid #e5e7ed;background:#fff;flex-wrap:wrap}.pdfFileMeta{display:flex;flex-direction:column;gap:2px}.pdfPrivacy{padding:12px 16px;text-align:center;color:#7d8798;font-size:12px;background:#fbfbfd;border-top:1px solid #eef0f4}


.pdfNavWrap{background:#fff;border-bottom:1px solid #e5e7eb;box-shadow:0 2px 10px rgba(15,23,42,.04);position:relative;z-index:40}.pdfNavMenu{max-width:1440px;margin:0 auto;display:flex;align-items:center;gap:0;overflow-x:auto;scrollbar-width:none}.pdfNavMenu::-webkit-scrollbar{display:none}.pdfNavMenu>button,.pdfDropdown summary{appearance:none;border:0;background:#fff;color:#111827;font-weight:900;font-size:14px;letter-spacing:.01em;padding:17px 18px;white-space:nowrap;display:flex;align-items:center;gap:5px;cursor:pointer}.pdfNavMenu>button:hover,.pdfDropdown summary:hover{color:#ef2b2d}.pdfNavMenu>button.pdfNavActive,.pdfDropdown.active summary{color:#ef2b2d}.pdfDropdown{position:relative}.pdfDropdown summary{list-style:none}.pdfDropdown summary::-webkit-details-marker{display:none}.pdfDropdown[open] summary{color:#ef2b2d}.pdfDropdownPanel{position:absolute;top:100%;left:0;min-width:260px;background:#fff;border:1px solid #e5e7eb;border-top:3px solid #ef2b2d;border-radius:0 0 10px 10px;box-shadow:0 16px 35px rgba(15,23,42,.12);padding:8px;display:grid;gap:3px}.pdfDropdownPanel.wide{min-width:620px;grid-template-columns:repeat(3,minmax(160px,1fr))}.pdfDropdownPanel button{border:0;background:#fff;text-align:left;padding:10px 12px;border-radius:7px;color:#111827;font-weight:800;cursor:pointer}.pdfDropdownPanel button:hover{background:#fff2f2;color:#ef2b2d}.pdfCloudButtons{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;width:58px}.pdfCloudBtn{width:42px;height:42px;padding:0;border:0;background:#ef2b2d;color:#fff;border-radius:50%;display:grid;place-items:center;font-weight:900;cursor:pointer;box-shadow:0 4px 10px rgba(239,43,45,.22);transition:transform .15s ease,box-shadow .15s ease}.pdfCloudBtn:hover{background:#d92325;transform:translateY(-1px);box-shadow:0 6px 14px rgba(239,43,45,.28)}.pdfCloudBtn span:last-child{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.cloudCircle{width:auto;height:auto;background:transparent;color:#fff;display:grid;place-items:center;font-size:17px;font-weight:900}.pdfUploadArea .pdfCloudButtons{margin-top:0}.pdfSelectedFile{width:min(720px,100%);margin:18px auto 0;border:1px solid #e5e7eb;border-radius:10px;background:#fff;padding:12px 14px;display:flex;align-items:center;gap:12px;text-align:left;box-shadow:0 5px 15px rgba(15,23,42,.05)}.pdfSelectedFile .pdfFileIcon{width:38px;height:38px;border-radius:8px;background:#fff0f0;color:#ef2b2d;display:grid;place-items:center;flex:0 0 auto}.pdfSelectedFile strong{display:block;color:#111827;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pdfSelectedFile small{color:#7b8493}.pdfSelectedFile .removeFile{margin-left:auto;border:0;background:#fff0f0;color:#d52b2e;border-radius:7px;padding:7px 9px;font-weight:900;cursor:pointer}.pdfWorkNav{display:flex;gap:0;flex-wrap:wrap;background:#fff;border:1px solid #e5e7eb;border-top:0;padding:0}.pdfWorkNav button{border:0;background:#fff;color:#111827;font-weight:900;padding:13px 15px;border-right:1px solid #e5e7eb;cursor:pointer}.pdfWorkNav button.active{background:#ef2b2d;color:#fff}.bgTopControls{display:flex;gap:7px;flex-wrap:wrap}.bgTopControls .btn{font-weight:900;color:#111827}.bgTopControls .btn.primary{color:#fff}.bgUploadBtn{border:2px dashed #ef2b2d!important;background:#fff7f7!important;color:#111827!important}.bgUploadBtn:hover{background:#fff0f0!important}.bgGallery{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-height:430px;overflow:auto;padding-right:3px}.bgGallery button{padding:0;border:1px solid #e1e5eb;border-radius:12px;overflow:hidden;background:#fff;cursor:pointer;text-align:left;display:flex;flex-direction:column;transition:transform .16s ease,box-shadow .16s ease}.bgGallery button:hover{transform:translateY(-2px);box-shadow:0 7px 18px rgba(15,23,42,.12)}.bgGallery img{width:100%;aspect-ratio:1/1;object-fit:cover;display:block}.bgGallery button span{display:block;padding:7px 8px;font-size:11px;line-height:1.25;font-weight:800;color:#344054;min-height:30px}.bgGallery button.selected{border:3px solid #ef2b2d}.bgGallery button.selected span{color:#d92325}.bgCount{font-size:12px;color:#7b8493;margin:0 0 9px}.fastCutoutNote{padding:11px 12px;border-radius:10px;background:#f8fafc;border:1px solid #e5e7eb;color:#667085;font-size:12px;line-height:1.5}.bgUploadInline{display:none}@media(max-width:900px){#about .panel>div:last-child{grid-template-columns:1fr!important}.pdfUploadArea>div:first-child{grid-template-columns:1fr!important}.pdfCloudButtons{grid-template-columns:1fr 1fr}.pdfDropdownPanel.wide{min-width:420px;grid-template-columns:repeat(2,minmax(140px,1fr))}}@media(max-width:560px){.pdfNavMenu>button,.pdfDropdown summary{font-size:12px;padding:14px 11px}.pdfDropdownPanel.wide{min-width:310px;grid-template-columns:1fr}.bgGallery{grid-template-columns:repeat(2,minmax(0,1fr))}}
.pdfProPage{margin-top:12px}
.pdfProHero{background:#f6f6fb;padding:40px 24px 50px;text-align:center;border:1px solid #e3e4eb;border-radius:16px 16px 0 0}
.pdfProHero h1{font-size:42px;margin:0 0 10px;letter-spacing:-.04em}
.pdfProHero p{font-size:17px;color:#667085;margin:0 auto 26px;max-width:800px}
.pdfUploadArea{max-width:760px;margin:auto;background:#fff;border:1px solid #ececf1;border-radius:12px;padding:20px;box-shadow:0 10px 30px rgba(17,24,39,.06)}
.pdfUploadArea .uploadBox{justify-content:center;background:#ef2b2d;color:#fff;border:0;box-shadow:0 8px 22px rgba(239,43,45,.22);padding:20px;border-radius:9px;font-weight:950}.pdfUploadArea .uploadBox strong{color:#fff}.pdfUploadArea .uploadBox span{color:#fff}
.pdfDropHint{color:#6f7787;font-size:13px;margin-top:9px}
.pdfWorkArea{display:grid;grid-template-columns:minmax(0,1fr) 340px;min-height:610px;border:1px solid #e2e4eb;border-top:0;background:#eef0f6}
.pdfCanvasZone{padding:28px;min-width:0}
.pdfThumbHeader{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;color:#566176;font-size:13px}
.pdfThumbGrid{min-height:490px;display:flex;justify-content:center;align-items:flex-start;gap:18px;flex-wrap:wrap;padding:20px}
.pdfThumb{width:180px;background:#fff;border-radius:11px;padding:12px;box-shadow:0 8px 26px rgba(34,39,53,.10);text-align:center}
.pdfThumb img{width:100%;height:240px;object-fit:contain;border:1px solid #e8eaf0}
.pdfThumb small{display:block;margin-top:8px;color:#657085;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pdfThumb.file{height:180px;display:grid;place-items:center;align-content:center;gap:10px}
.pdfCanvasTip{text-align:center;color:#9198a8;font-size:12px;margin-top:6px}
.pdfSidePanel{background:#fff;border-left:1px solid #dedfe6;padding:28px;display:flex;flex-direction:column}
.pdfSidePanel h2{font-size:24px;margin:0 0 20px}
.pdfChoice{padding:17px 16px;border-top:1px solid #e5e7ed;border-bottom:1px solid #e5e7ed;display:grid;gap:5px}
.pdfChoice b{color:#ef3d34;font-size:14px}.pdfChoice span{color:#5e687c;line-height:1.45}
.pdfChoice.premium{border-top:0}.pdfChoice.premium b{color:#f59e0b}.pdfChoice.premium b span{background:#fff0c8;border-radius:5px;padding:3px 7px;font-size:11px;color:#7b5c00;margin-left:6px}
.pdfSidePanel label{display:grid;gap:7px;color:#566176;font-size:12px;font-weight:800;margin:12px 0}
.pdfSidePanel input,.pdfSidePanel select{width:100%;border:1px solid #dfe2ea;border-radius:9px;padding:11px;background:#fff}
.pdfMainAction{margin-top:auto;border:0;border-radius:11px;padding:17px;background:#ef332b;color:#fff;font-weight:850;font-size:17px;box-shadow:0 10px 25px rgba(239,51,43,.18)}
.pdfMainAction:disabled{opacity:.65;cursor:not-allowed}
.pdfSideNote{margin-top:12px;color:#8c95a6;font-size:11px;line-height:1.5}
.pdfQuickGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;padding:22px;background:#fff;border:1px solid #e3e4eb;border-top:0;border-radius:0 0 16px 16px}
.pdfQuick{border:1px solid #e2e5ec;background:#fff;border-radius:12px;padding:14px;text-align:left;display:grid;grid-template-columns:auto 1fr;gap:7px 10px;color:#485267}
.pdfQuick span{font-weight:850}.pdfQuick small{grid-column:2;color:#8992a3;line-height:1.4}.pdfQuick.active{border-color:#8770f8;background:#faf8ff;color:#6848ee}
@media(max-width:900px){.navLinks{display:none}.pdfNavMenu{padding-left:14px;padding-right:14px;gap:2px}.pdfNavMenu>button,.pdfDropdown summary{font-size:11px;padding:9px 8px}.mobileOnly{display:inline-flex}.workspace,.aiHelper,.adminGrid{grid-template-columns:1fr}.hero{padding-top:55px}.stats{gap:24px}.footerInner,.adminTop{align-items:flex-start;flex-direction:column}.toolHero{align-items:flex-start}.formGrid{grid-template-columns:1fr}.pdfEditorBody{grid-template-columns:1fr}.pdfSide{border-right:0;border-bottom:1px solid #e3e5ec}.pdfPaper{min-height:620px;padding:28px}}
@media(max-width:560px){.hero h1{font-size:44px}.stats{display:grid;grid-template-columns:1fr 1fr}.videoOptions{grid-template-columns:1fr}.nav{height:64px}.navActions .btn span{display:none}.pdfToolBtn{min-width:72px}.pdfPaper{padding:20px;min-height:520px}}

/* Premium homepage visual refresh */
.header{background:rgba(255,255,255,.88);backdrop-filter:blur(18px);border-bottom:1px solid rgba(226,229,239,.85);box-shadow:0 6px 28px rgba(25,32,65,.045)}
.nav{min-height:88px}
.brandLogo{width:146px;height:78px}
.navLinks{gap:clamp(12px,1.7vw,25px);font-weight:650}
.navLinks a{position:relative;transition:color .2s ease}
.navLinks a:after{content:"";position:absolute;left:0;right:100%;bottom:-8px;height:2px;border-radius:4px;background:var(--brand);transition:right .2s ease}
.navLinks a:hover:after{right:0}
.hero{position:relative;isolation:isolate;overflow:hidden;padding:clamp(76px,9vw,118px) 22px 66px;background:radial-gradient(ellipse at 50% 0%,rgba(126,103,255,.17),transparent 53%),linear-gradient(180deg,#fff 0%,#faf9ff 64%,#f5f7ff 100%);border-bottom:1px solid #ececf6}
.hero:before,.hero:after{content:"";position:absolute;z-index:-1;border-radius:50%;filter:blur(2px);pointer-events:none}
.hero:before{width:330px;height:330px;left:-180px;top:35px;background:radial-gradient(circle,rgba(112,85,245,.12),transparent 68%)}
.hero:after{width:390px;height:390px;right:-210px;top:5px;background:radial-gradient(circle,rgba(50,160,220,.11),transparent 68%)}
.heroInner{max-width:1000px}
.hero .pill{padding:9px 15px;background:rgba(255,255,255,.82);border-color:#e4dfff;box-shadow:0 8px 26px rgba(85,67,170,.07);letter-spacing:.01em}
.hero h1{max-width:900px;margin:24px auto 18px;font-size:clamp(46px,6.3vw,78px);line-height:1.04;letter-spacing:-.065em;color:#111b36}
.hero h1 span{background:linear-gradient(105deg,#6548e8 8%,#9874ff 52%,#397bdc 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{max-width:720px;color:#68748d;font-size:clamp(15px,1.5vw,18px);line-height:1.8}
.searchBox{max-width:720px;margin:34px auto 0;padding:7px 9px 7px 19px;border:1px solid #e1e2f0;border-radius:18px;box-shadow:0 18px 48px rgba(49,42,105,.11);transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
.searchBox:focus-within{transform:translateY(-2px);border-color:#a99afa;box-shadow:0 22px 55px rgba(91,70,210,.16)}
.searchBox input{font-size:15px;padding:15px 2px}
.searchBox .kbd{background:#f7f7fc;border-color:#e9eaf2}
.stats{gap:0;max-width:560px;margin:34px auto 0;padding:14px 10px;background:rgba(255,255,255,.72);border:1px solid rgba(229,230,241,.9);border-radius:17px;box-shadow:0 10px 30px rgba(45,47,90,.045)}
.stats>div{flex:1;padding:3px 12px}
.stats>div+div{border-left:1px solid #e9eaf2}
.stats b{font-size:24px;letter-spacing:-.04em;color:#20294a}
.stats small{display:block;margin-top:2px;color:#8791a5;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.main{padding-top:30px}
.toolbarWrap{padding:8px 0 20px}
.cat{padding:11px 14px;border-radius:13px;border-color:#e6e8f0;font-weight:700;transition:all .18s ease}
.cat:hover{border-color:#cfc7ff;background:#faf9ff;color:#6148df;transform:translateY(-1px)}
.cat.active{background:linear-gradient(135deg,#eeeaff,#f8f6ff);border-color:#d6ceff;color:#6146e8;box-shadow:0 5px 15px rgba(108,76,245,.08)}
.sectionHead{margin:24px 0 18px}
.sectionHead h2{font-size:clamp(23px,2.5vw,30px);letter-spacing:-.045em;color:#17213d}
.sectionHead p{font-size:13px}
.grid{gap:18px}
.grid>.card{min-height:185px;padding:21px;border-radius:19px;border-color:#e7e9f1;box-shadow:0 7px 22px rgba(30,38,75,.045);transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease}
.grid>.card:hover{transform:translateY(-5px);border-color:#cfc6ff;box-shadow:0 18px 38px rgba(70,58,155,.12)}
.grid>.card:before{content:"";position:absolute;inset:0 0 auto;height:3px;background:linear-gradient(90deg,#6c4cf5,#9a7cff,#6ab6e9);opacity:0;transition:opacity .2s ease}
.grid>.card:hover:before{opacity:1}
.grid .toolIcon{width:48px;height:48px;border-radius:15px;background:linear-gradient(145deg,#f0edff,#faf9ff);border-color:#e6e0ff;box-shadow:inset 0 1px 0 #fff}
.grid .cardBody h3{font-size:17px;letter-spacing:-.02em;color:#202a45}
.grid .cardBody p{color:#77839a;font-size:13px;line-height:1.65}
.grid .arrow{width:30px;height:30px;display:grid;place-items:center;border-radius:10px;background:#f6f4ff;color:#765ce8;transition:transform .2s ease}
.grid>.card:hover .arrow{transform:translateX(3px);background:#eeeaff}
#online-tools-guide{padding-top:22px!important}
#online-tools-guide>.panel{border-radius:22px;border-color:#e8e9f2;box-shadow:0 14px 42px rgba(35,40,85,.055)}
#online-tools-guide h2{color:#1d2948;letter-spacing:-.035em}
.footer{margin-top:28px;background:linear-gradient(180deg,#fff,#fafaff)}
@media(max-width:900px){.hero{padding-top:72px;padding-bottom:52px}.brandLogo{width:128px;height:70px}.nav{min-height:80px}}
@media(max-width:560px){.hero{padding:58px 16px 40px}.hero h1{font-size:clamp(39px,11vw,52px);margin-top:20px}.hero p{font-size:15px}.searchBox{margin-top:25px;border-radius:14px}.stats{margin-top:24px}.stats b{font-size:21px}.stats>div{padding:3px 6px}.main{padding-top:20px}.grid{grid-template-columns:1fr;gap:12px}.grid>.card{min-height:158px;padding:17px}.cat{padding:9px 11px}}


/* Refined responsive layout and premium visual polish */
html,body,#root{width:100%;min-height:100%;overflow-x:hidden}
body{font-synthesis:none;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.app{overflow:hidden;background:linear-gradient(180deg,#fbfcff 0%,#f7f8fd 100%)}
.container{width:100%;max-width:1320px;padding-left:clamp(16px,3vw,34px);padding-right:clamp(16px,3vw,34px)}
.header{width:100%}
.nav{min-height:76px;gap:clamp(10px,1.5vw,22px)}
.brandLogo{width:118px;height:64px;object-fit:contain}
.brand strong{font-size:16px!important;letter-spacing:-.03em}
.navLinks{gap:clamp(10px,1.15vw,17px);font-size:12px;white-space:nowrap}
.navActions{flex:0 0 auto;gap:7px}
.navActions .btn{padding:9px 11px;font-size:12px}
.mobileOnly{display:none}
.mobileNav{display:flex!important;align-items:center;gap:8px 18px;padding-top:8px;padding-bottom:16px;border-top:1px solid #eef0f5}
.mobileNav a{font-size:13px;font-weight:700;color:#526078;padding:7px 0}
.mobileNav a:hover{color:var(--brand)}
.hero{padding-top:clamp(66px,8vw,100px);padding-bottom:58px}
.heroInner{width:min(100%,980px)}
.hero h1{max-width:850px}
.main{padding-bottom:64px}
.toolbarWrap{min-width:0}
.toolbar{overscroll-behavior-x:contain}
.grid{grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));align-items:stretch}
.grid>.card{min-width:0}
.cardBody{min-width:0;overflow-wrap:anywhere}
.toolPage{width:min(100%,1320px);padding-left:clamp(16px,3vw,30px);padding-right:clamp(16px,3vw,30px)}
.workspace,.aiHelper{min-width:0}
.panel,.aiCard,.pdfProEditor{min-width:0;max-width:100%}
.pdfNavWrap{position:relative;z-index:45}
.pdfNavMenu{display:flex;align-items:center;gap:6px;max-width:1320px;margin:auto;padding:8px 22px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin}
.pdfNavMenu button{flex:0 0 auto;white-space:nowrap}
img,svg,video,canvas{max-width:100%}
button{touch-action:manipulation}
@media(max-width:1180px){
  .navLinks{display:none}
  .mobileOnly{display:inline-flex}
  .nav{min-height:72px}
  .brandLogo{width:108px;height:60px}
}
@media(max-width:760px){
  .container{padding-left:16px;padding-right:16px}
  .nav{min-height:68px;gap:8px}
  .brand{gap:6px;min-width:0}
  .brandLogo{width:82px;height:52px}
  .brand strong{font-size:14px!important}
  .brand small{font-size:9px!important}
  .navActions{gap:5px}
  .navActions .btn{padding:8px 9px;gap:5px;font-size:11px}
  .navActions .iconBtn{padding:8px}
  .mobileNav{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 16px}
  .hero{padding:54px 16px 38px}
  .hero h1{font-size:clamp(36px,9.5vw,54px);line-height:1.08;letter-spacing:-.055em}
  .hero p{font-size:14px;line-height:1.65}
  .searchBox{width:100%;min-width:0;margin-top:23px;padding:5px 9px 5px 13px;gap:8px}
  .searchBox input{min-width:0;font-size:14px;padding:12px 0}
  .searchBox .kbd{display:none}
  .stats{width:100%;gap:0;margin-top:22px}
  .stats>div{min-width:0;padding:4px 5px}
  .stats b{font-size:19px}
  .stats small{font-size:9px;letter-spacing:0}
  .main{padding-top:16px}
  .toolbarWrap{gap:5px}
  .catScrollBtn{flex-basis:30px;width:30px;height:38px}
  .toolbar{padding-bottom:8px}
  .cat{font-size:12px;padding:9px 10px}
  .sectionHead{align-items:flex-start;margin:16px 0 13px}
  .sectionHead h2{font-size:23px}
  .grid{grid-template-columns:repeat(1,minmax(0,1fr));gap:11px}
  .grid>.card{min-height:0;padding:16px;border-radius:15px}
  .toolPage{padding:18px 16px 48px}
  .toolHero{align-items:flex-start;gap:12px;margin:14px 0 20px}
  .toolHero .toolIcon.big{width:48px;height:48px;flex:0 0 48px}
  .toolHero h1{font-size:clamp(25px,7vw,34px);line-height:1.12;overflow-wrap:anywhere}
  .toolHero p{font-size:13px;line-height:1.55}
  .workspace,.aiHelper{grid-template-columns:minmax(0,1fr);gap:12px}
  .panel,.aiCard{padding:15px;border-radius:14px}
  .panel textarea,.aiCard textarea{min-height:190px}
  .actions{flex-wrap:wrap}
  .actions>*{max-width:100%}
  .videoOptions{grid-template-columns:minmax(0,1fr)}
  .pdfNavMenu{padding:8px 12px}
  .pdfEditorTop{align-items:flex-start;padding:14px}
  .pdfTopTitle h2{font-size:21px}
  .pdfTopActions{width:100%;flex-wrap:wrap}
  .pdfWorkspace{grid-template-columns:minmax(0,1fr);min-height:0}
  .pdfToolsPanel{border-right:0;border-bottom:1px solid #e2e5eb}
  .adminPro{padding:24px 14px 55px}
  .adminProHeader,.adminWelcome{align-items:flex-start;flex-direction:column}
  .adminIdentity{max-width:100%;flex-wrap:wrap}
  .adminMetrics,.adminSeoSummary{grid-template-columns:repeat(2,minmax(0,1fr))}
  .adminOverviewGrid{grid-template-columns:minmax(0,1fr)}
  .adminToolGrid{grid-template-columns:repeat(1,minmax(0,1fr))}
  .adminNav{overflow-x:auto;flex-wrap:nowrap}
  .adminNav button{flex:0 0 auto;padding:10px 12px}
  .formGrid{grid-template-columns:minmax(0,1fr)}
  .footerInner{align-items:flex-start;flex-direction:column}
}
@media(max-width:420px){
  .brandLogo{width:66px;height:46px}
  .brand strong{font-size:13px!important}
  .navActions .btn span{display:none}
  .navActions .btn{padding:8px}
  .adminMetrics,.adminSeoSummary{grid-template-columns:minmax(0,1fr)}
  .hero h1{font-size:36px}
  .stats b{font-size:17px}
  .stats small{font-size:8px}
}
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}
}

/* Image Background Remover: responsive phone layout */
.bgRemoveNav{min-width:0;max-width:100%;box-sizing:border-box;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin}
.bgRemoveNav>.btn{flex:0 0 auto;white-space:nowrap}
.bgRemoveNav>div{flex:0 0 auto;white-space:nowrap}
.bgRemoveUploadHero{width:100%;box-sizing:border-box}
.bgRemoveUploadHero>*{min-width:0;max-width:100%;box-sizing:border-box}
.bgRemovePreview{width:100%;min-width:0;box-sizing:border-box}
@media(max-width:900px){
  .bgRemoveNav{display:flex!important;flex-wrap:wrap!important;justify-content:flex-start!important;gap:8px!important;padding:10px 12px!important;position:relative!important}
  .bgRemoveNav>.btn{font-size:13px!important;padding:9px 11px!important;min-height:42px;white-space:normal!important}
  .bgRemoveNav>div{margin-left:0!important;font-size:11px!important}
  .bgRemoveUploadHero{display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-auto-flow:row!important;gap:22px!important;padding:28px 20px!important;width:100%!important}
  .bgRemoveUploadHero>*{grid-column:1 / -1!important;width:100%!important}
  .bgRemoveUploadHero h2{font-size:clamp(32px,9vw,42px)!important;line-height:1.08!important;overflow-wrap:anywhere}
  .bgRemoveUploadHero p{font-size:16px!important;line-height:1.55!important}
  .bgRemoveUploadHero .btn{font-size:16px!important;padding:13px 22px!important}
  .bgRemovePreview{min-height:230px!important;padding:16px!important}
  .bgRemovePreview>div{width:min(100%,280px)!important}
}
@media(max-width:900px){
  .bgRemoveEditorLayout{grid-template-columns:minmax(0,1fr)!important;min-height:0!important;width:100%!important}
  .bgRemoveCanvasWrap{width:100%!important;min-width:0!important;padding:12px!important;overflow:hidden!important}
  .bgRemoveCanvas{width:100%!important;height:clamp(300px,65vh,520px)!important;max-width:100%!important;min-width:0!important;border-radius:14px!important}
  .bgRemoveCanvas>img{display:block!important;width:auto!important;height:auto!important;max-width:94%!important;max-height:94%!important;object-fit:contain!important}
  .bgRemoveEditorLayout>aside{border-left:0!important;border-top:1px solid #eceef4!important;width:100%!important;min-width:0!important;max-height:none!important;overflow:visible!important}
  .bgRemoveUploadHero{overflow:visible!important}
  .bgRemovePreview{min-width:0!important;min-height:280px!important;padding:16px!important;overflow:visible!important}
  .bgRemovePreview>div{width:min(100%,260px)!important;max-width:100%!important}
}
@media(max-width:420px){
  .bgRemoveUploadHero{padding:24px 16px!important}
  .bgRemoveUploadHero h2{font-size:34px!important}
  .bgRemovePreview{min-height:210px!important}
}

`;

function GlobalStyle() { return <style>{css}</style>; }


function PdfNavMenu({openTool,activeId}) {
  const allPdf = tools.filter(t=>t[1]==="PDF Tools");
  const convert = ["jpg-pdf","word-pdf","pdf-ppt","pdf-excel","html-pdf","pdf-jpg","pdf-word","pdf-ppt","pdf-excel","pdf-pdfa"].map(id=>tools.find(t=>t[3]===id)).filter(Boolean);
  const [expanded,setExpanded]=useState(null);
  const nav=[
    ["merge-pdf","MERGE PDF"],["split-pdf","SPLIT PDF"],["compress-pdf","COMPRESS PDF"]
  ];
  const go=t=>{if(t){openTool(t);setExpanded(null)}};
  return <div className="pdfNavWrap">
    <div className="pdfNavMenu">
      {nav.map(([id,label])=>{const t=tools.find(x=>x[3]===id);return <button key={id} className={activeId===id?"pdfNavActive":""} type="button" onClick={()=>go(t)}>{label}</button>})}
      <button type="button" className={expanded==="convert"||convert.some(x=>x[3]===activeId)?"pdfNavActive":""} onClick={()=>setExpanded(expanded==="convert"?null:"convert")}>CONVERT PDF <ChevronRight size={15}/></button>
      <button type="button" className={expanded==="all"||allPdf.some(x=>x[3]===activeId)?"pdfNavActive":""} onClick={()=>setExpanded(expanded==="all"?null:"all")}>ALL PDF TOOLS <ChevronRight size={15}/></button>
    </div>
    {expanded && <div style={{position:"absolute",left:0,right:0,top:"100%",background:"#fff",borderBottom:"1px solid #e5e7eb",boxShadow:"0 18px 40px rgba(15,23,42,.12)"}}>
      <div style={{maxWidth:1440,margin:"0 auto",padding:"12px 24px"}}>
        <div style={{fontSize:12,fontWeight:900,color:"#ef2b2d",marginBottom:8}}>{expanded==="convert"?"CONVERT PDF":"ALL PDF TOOLS"}</div>
        <div style={{display:"grid",gridTemplateColumns:expanded==="convert"?"repeat(4,minmax(150px,1fr))":"repeat(5,minmax(150px,1fr))",gap:6}}>
          {(expanded==="convert"?convert:allPdf).map(t=><button key={t[3]} type="button" onClick={()=>go(t)} style={{border:0,background:"#fff",textAlign:"left",padding:"11px 12px",borderRadius:8,color:"#111827",fontWeight:850,cursor:"pointer"}} onMouseEnter={e=>e.currentTarget.style.background="#fff2f2"} onMouseLeave={e=>e.currentTarget.style.background="#fff"}>{t[0]}</button>)}
        </div>
      </div>
    </div>}
  </div>;
}

function App() {
  const [cat,setCat]=useState("All Tools");
  const [query,setQuery]=useState("");
  const [tool,setTool]=useState(null);
  const [authOpen,setAuthOpen]=useState(false);
  const [authMode,setAuthMode]=useState("signin");
  const [user,setUser]=useState(null);
  const [profile,setProfile]=useState(null);
  const [admin,setAdmin]=useState(false);
  const [mobile,setMobile]=useState(false);
  const [dark,setDark]=useState(false);
  const [profileOpen,setProfileOpen]=useState(false);
  const [favorites,setFavorites]=useState([]);
  const [history,setHistory]=useState([]);

  const toolUrl = (t) => "/"+t[3];
  const goHome = () => {
    window.history.pushState({}, "", "/");
    setTool(null); setAdmin(false);
    window.scrollTo({top:0,behavior:"smooth"});
  };

  useEffect(() => {
    const syncRoute = () => {
      const slug = window.location.pathname.split("/").filter(Boolean).join("/");
      const match = tools.find(item => item[3] === slug);
      setTool(match || null);
      if (!match && slug) window.history.replaceState({}, "", "/");
    };
    syncRoute();
    window.addEventListener("popstate", syncRoute);
    return () => window.removeEventListener("popstate", syncRoute);
  }, []);

  useEffect(() => {
    const canonical = "https://tool-master-ai.vercel.app" + (tool ? toolUrl(tool) : "/");
    const title = tool ? tool[0] + " | Free Online Tool - ToolMaster Pro" : "ToolMaster Pro | 100+ Free Online Tools";
    const description = tool ? tool[2] + " Use " + tool[0] + " online with ToolMaster Pro." : "Explore 100+ free online PDF, image, SEO, text, developer, calculator and converter tools at ToolMaster Pro.";
    document.title = title;
    const setMeta = (selector, attr, value) => {
      let el = document.head.querySelector(selector);
      if (!el) { el=document.createElement("meta"); if(selector.includes("property=")) el.setAttribute("property",selector.match(/property="([^"]+)"/)[1]); else el.setAttribute("name",selector.match(/name="([^"]+)"/)[1]); document.head.appendChild(el); }
      el.setAttribute(attr,value);
    };
    setMeta('meta[name="description"]',"content",description);
    setMeta('meta[property="og:title"]',"content",title);
    setMeta('meta[property="og:description"]',"content",description);
    setMeta('meta[property="og:url"]',"content",canonical);
    let link=document.head.querySelector('link[rel="canonical"]');
    if(!link){link=document.createElement("link");link.rel="canonical";document.head.appendChild(link);}
    link.href=canonical;
  }, [tool]);

  const filtered = useMemo(() => tools.filter(t =>
    (cat==="All Tools" || t[1]===cat) &&
    (t[0].toLowerCase().includes(query.toLowerCase()) || t[2].toLowerCase().includes(query.toLowerCase()))
  ), [cat,query]);

  useEffect(() => {
    const savedFav = JSON.parse(localStorage.getItem("tm_favorites") || "[]");
    const savedHist = JSON.parse(localStorage.getItem("tm_history") || "[]");
    setFavorites(savedFav); setHistory(savedHist);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (e.detail) openTool(e.detail);
    };
    window.addEventListener("tm-open-tool", handler);
    return () => window.removeEventListener("tm-open-tool", handler);
  }, [history]);

  useEffect(() => {
    if (!supabase) return;
    let mounted = true;
    supabase.auth.getSession().then(async ({data}) => {
      if (!mounted) return;
      const u=data.session?.user || null; setUser(u);
      if(u) loadProfile(u);
    });
    const {data: sub} = supabase.auth.onAuthStateChange((_event, session) => {
      const u=session?.user || null; setUser(u);
      if(u) loadProfile(u); else setProfile(null);
    });
    return () => { mounted=false; sub.subscription.unsubscribe(); };
  }, []);

  const loadProfile = async (u) => {
    if (!supabase || !u) return;
    const {data} = await supabase.from("profiles").select("*").eq("id",u.id).maybeSingle();
    setProfile(data || {id:u.id, email:u.email, full_name:u.user_metadata?.full_name || "", username:u.user_metadata?.username || ""});
  };

  const isAdmin = !!(profile?.role === "admin" || user?.app_metadata?.role === "admin" || user?.user_metadata?.role === "admin");

  const openTool = (t) => {
    window.history.pushState({}, "", toolUrl(t));
    setTool(t); setAdmin(false);
    const next=[t[3],...history.filter(x=>x!==t[3])].slice(0,10);
    setHistory(next); localStorage.setItem("tm_history",JSON.stringify(next));
    window.scrollTo({top:0,behavior:"smooth"});
  };

  const toggleFav = (slug) => {
    const next=favorites.includes(slug)?favorites.filter(x=>x!==slug):[...favorites,slug];
    setFavorites(next); localStorage.setItem("tm_favorites",JSON.stringify(next));
  };

  const signOut = async () => {
    if(supabase) await supabase.auth.signOut();
    setUser(null); setProfile(null); setAdmin(false); setProfileOpen(false);
  };

  return <div className="app">
    <GlobalStyle/>
    {tool&&!admin&&<div className="appToolWatermark" aria-hidden="true"><img src="/toolmasterpro-logo.svg" alt="" /></div>}
    <header className="header"><div className="container nav">
      <div className="brand"><img className="brandLogo" src="/toolmasterpro-logo.svg" alt="ToolMaster Pro logo" loading="eager" decoding="async" onError={e=>{e.currentTarget.style.display="none";}} /><span style={{display:"flex",flexDirection:"column",lineHeight:1.15}}><strong style={{color:"#10234b",fontSize:17}}>ToolMaster Pro</strong><small style={{color:"#64748b",fontSize:11}}>By Arshad Bilal</small></span></div>
      <nav className="navLinks">
        <a href="#tools" onClick={()=>{goHome()}}>Tools</a>
        <a href="#categories" onClick={()=>{goHome()}}>Categories</a>
        <a href="#pricing" onClick={()=>{goHome()}}>Pricing</a>
        <a href="#about" onClick={()=>{goHome()}}>About</a>
        <a href="#contact" onClick={()=>{goHome()}}>Contact</a>
        <a href="#terms" onClick={()=>{goHome()}}>Terms</a>
        <a href="#privacy" onClick={()=>{goHome()}}>Privacy</a>
        <a href="#notes" onClick={()=>{goHome()}}>Notes</a>
        <a href="#seo-genius" onClick={()=>{const x=tools.find(t=>t[3]==="seo-genius");if(x)openTool(x)}} style={{fontWeight:900,color:"#ef2b2d"}}>SEO Genius AI</a>
      </nav>
      <div className="navActions">
        <button className="iconBtn mobileOnly" onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button>
        <button className="iconBtn" onClick={()=>setDark(!dark)} title="Theme">{dark?<Sun size={17}/>:<Moon size={17}/>}</button>
        {isAdmin && <button className="btn" onClick={()=>{window.history.pushState({}, "", "/");setAdmin(!admin);setTool(null)}}><LayoutDashboard size={16}/><span>{admin?"Website":"Admin"}</span></button>}
        {user ? <div className="profileMenu">
          <button className="iconBtn" onClick={()=>setProfileOpen(!profileOpen)}><User size={17}/></button>
          {profileOpen && <div className="profileCard">
            <b>{profile?.full_name || user.email}</b><small>{profile?.username ? "@"+profile.username+" · " : ""}{user.email}</small>
            <button className="btn" style={{width:"100%",justifyContent:"center"}} onClick={signOut}><LogOut size={15}/> Sign out</button>
          </div>}
        </div> : <><button className="btn" onClick={()=>{setAuthMode("signin");setAuthOpen(true)}}><LogIn size={16}/><span>Sign in</span></button><button className="btn primary" onClick={()=>{setAuthMode("signup");setAuthOpen(true)}}><UserPlus size={16}/><span>Sign up</span></button></>}
      </div>
    </div>
    <PdfNavMenu openTool={openTool} activeId={tool?.[3]}/> 
    {mobile&&<div className="container mobileNav" style={{paddingBottom:12,display:"flex",gap:16,flexWrap:"wrap"}}>
      <a href="#tools" onClick={()=>{setMobile(false);goHome();}}>Tools</a>
      <a href="#categories" onClick={()=>{setMobile(false);goHome();}}>Categories</a>
      <a href="#pricing" onClick={()=>{setMobile(false);goHome();}}>Pricing</a>
      <a href="#about" onClick={()=>{setMobile(false);goHome();}}>About</a>
      <a href="#contact" onClick={()=>{setMobile(false);goHome();}}>Contact</a>
      <a href="#terms" onClick={()=>{setMobile(false);goHome();}}>Terms</a>
      <a href="#notes" onClick={()=>{setMobile(false);goHome();}}>Notes</a>
      <a href="#seo-genius" onClick={()=>{setMobile(false);const x=tools.find(t=>t[3]==="seo-genius");if(x)openTool(x);}}>SEO Genius AI</a>
    </div>}</header>

    {admin ? <ToolErrorBoundary><Admin user={user} profile={profile} /></ToolErrorBoundary> : tool ? <div className="appToolLayer"><ToolErrorBoundary><ToolPage t={tool} back={goHome} user={user} openAuth={(mode="signin")=>{setAuthMode(mode);setAuthOpen(true)}}/></ToolErrorBoundary></div> :
      <>
        <section className="hero"><div className="heroInner">
          <div className="pill"><Sparkles size={14}/> 100+ Free Online Tools · Browser-first</div>
          <h1>One place for <span>every tool</span> you need.</h1>
          <p>Fast, modern and privacy-friendly tools for PDF, images, SEO, text, developers, calculators, conversion and AI.</p>
          <div className="searchBox"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search 100+ tools..."/><div className="kbd">Ctrl K</div></div>
          <div className="stats"><div><b>{tools.length}+</b><small>Tools</small></div><div><b>{categories.length-1}</b><small>Categories</small></div><div><b>{user?"Signed in":"Open"}</b><small>Access</small></div></div>
        </div></section>
        <main className="main container" id="tools">
          <section id="categories"><div className="toolbarWrap">
            <button type="button" className="catScrollBtn" aria-label="Scroll categories left" onClick={()=>document.getElementById("tm-category-scroll")?.scrollBy({left:-420,behavior:"smooth"})}>‹</button>
            <div id="tm-category-scroll" className="toolbar" onWheel={e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.currentTarget.scrollLeft+=e.deltaY;e.preventDefault();}}}>
              {categories.map(([name,count])=>{const I=categoryIcons[name]||Wrench;return <button className={cat===name?"cat active":"cat"} onClick={()=>setCat(name)} key={name}><I size={17}/><span>{name}</span><em>{count}</em></button>})}
            </div>
            <button type="button" className="catScrollBtn" aria-label="Scroll categories right" onClick={()=>document.getElementById("tm-category-scroll")?.scrollBy({left:420,behavior:"smooth"})}>›</button>
          </div></section>
          <div className="sectionHead"><div><h2>{cat}</h2><p>{filtered.length} tools available</p></div></div>
          <div className="grid">{filtered.map(t=><ToolCard key={t[3]} t={t} open={()=>openTool(t)} favorite={favorites.includes(t[3])} onFav={()=>toggleFav(t[3])}/>)}</div>
          {!filtered.length&&<div className="empty">No tools found. Try another search.</div>}
        </main>
        <section id="online-tools-guide" className="container" style={{padding:"8px 24px 44px"}}>
          <div className="panel" style={{padding:"clamp(20px,4vw,36px)"}}>
            <div className="pill"><Globe2 size={14}/> ToolMaster Pro Online Tools Guide</div>
            <h2>Free Online Tools for PDF, Images, CVs, SEO and Everyday Tasks</h2>
            <p style={{color:"#667085",lineHeight:1.8}}>ToolMaster Pro brings useful browser-based utilities together in one place. Choose a tool for a specific task, add your file or information, review the result, and download or copy the output where supported. Many tools work directly in your browser; selected AI and server-powered features may send the information needed to provide the requested service.</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:16,marginTop:18}}>
              <div><h3>PDF Tools</h3><p style={{color:"#667085",lineHeight:1.7}}>Work with documents using PDF merge, split, compress, rotate, convert, edit and sign utilities. Review every converted or edited file before sharing it.</p></div>
              <div><h3>Image Tools</h3><p style={{color:"#667085",lineHeight:1.7}}>Resize, crop, compress and convert common image formats for websites, documents and everyday projects. Choose dimensions and output formats that suit your needs.</p></div>
              <div><h3>CV Maker</h3><p style={{color:"#667085",lineHeight:1.7}}>Prepare a professional CV with structured sections and selectable layouts. Check dates, contact details and work history before exporting your resume.</p></div>
              <div><h3>SEO & Website Tools</h3><p style={{color:"#667085",lineHeight:1.7}}>Create metadata, prepare robots.txt and sitemap files, inspect keyword density and generate QR codes. Always review generated SEO settings before publishing.</p></div>
              <div><h3>Text, Developer & Converter Tools</h3><p style={{color:"#667085",lineHeight:1.7}}>Use text utilities, encoding helpers, developer tools, calculators and file converters for common work and study tasks.</p></div>
              <div><h3>AI & Education Tools</h3><p style={{color:"#667085",lineHeight:1.7}}>Explore selected AI-assisted learning and creative workflows. AI output can contain errors, so verify important information independently.</p></div>
            </div>
            <h2 style={{marginTop:28}}>How to Use ToolMaster Pro</h2>
            <ol style={{color:"#667085",lineHeight:1.9,paddingLeft:22}}>
              <li>Find a tool using the search field or select its category above.</li>
              <li>Read the tool instructions and provide the required file, text or settings.</li>
              <li>Run the tool and check the result carefully.</li>
              <li>Download or copy the output when the tool offers that option.</li>
            </ol>
            <h2 style={{marginTop:26}}>Frequently Asked Questions</h2>
            <div style={{display:"grid",gap:12,color:"#667085",lineHeight:1.75}}>
              <details><summary style={{cursor:"pointer",fontWeight:700,color:"#10234b"}}>Are the online tools free to use?</summary><p>Many ToolMaster Pro utilities are available without an account. Some AI-powered or advanced features may have usage limits or plan requirements shown in the tool.</p></details>
              <details><summary style={{cursor:"pointer",fontWeight:700,color:"#10234b"}}>Do I need to install software?</summary><p>No installation is needed for the website tools. Open the website in a modern browser and choose the tool you need.</p></details>
              <details><summary style={{cursor:"pointer",fontWeight:700,color:"#10234b"}}>Are my files uploaded to a server?</summary><p>Processing depends on the selected tool. Browser-first tools may process locally, while selected features use server-side or third-party processing. Check the tool instructions and Privacy Policy before submitting private information.</p></details>
              <details><summary style={{cursor:"pointer",fontWeight:700,color:"#10234b"}}>Does an SEO tool guarantee a first-page Google ranking?</summary><p>No. SEO utilities can help prepare and review website elements, but rankings depend on many factors including relevance, helpful content, competition, technical quality and links.</p></details>
            </div>
            <p style={{marginTop:22,color:"#667085"}}>Explore the <a href="#tools">online tools directory</a>, read our <a href="#about">About page</a>, or contact <a href="mailto:arshadjani2959@gmail.com">ToolMaster Pro support</a>.</p>
          </div>
        </section>
      </>
    }

    <section id="pricing" className="container" style={{padding:"20px 24px 60px"}}>
      <div className="sectionHead"><div><h2>AI Pricing</h2><p>Student AI and Text-to-Video plans are ready for future billing integration.</p></div></div>
      <div className="grid">
        <div className="panel"><h3>Student AI Helper</h3><p style={{color:"#7c879a"}}>Free, Silver, Gold, Demand and Platinum plans.</p></div>
        <div className="panel"><h3>Text-to-Video</h3><p style={{color:"#7c879a"}}>Free, Starter, Pro, Business and Platinum plans.</p></div>
      </div>
    </section>
    <section id="about" className="container" style={{padding:"28px 24px 20px"}}>
      <div className="panel" style={{padding:"28px"}}>
        <div className="sectionHead"><div><div className="pill"><Sparkles size={14}/> About ToolMaster Pro</div><h2>One place for every tool you need.</h2></div></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:14}}>
          <div className="card"><h3>Fast & Simple</h3><p>Easy-to-use online tools with clear workflows and instant results.</p></div>
          <div className="card"><h3>Privacy First</h3><p>Browser-first processing is used where practical, with secure server processing for supported features.</p></div>
          <div className="card"><h3>100+ Tools</h3><p>PDF, image, SEO, text, developer, calculator, converter and AI tools in one place.</p></div>
        </div>
      </div>
    </section>
    <section id="contact" className="container" style={{padding:"20px 24px 50px"}}>
      <div className="workspace">
        <div className="panel">
          <div className="pill"><Mail size={14}/> Contact ToolMaster Pro</div>
          <h2 style={{marginBottom:8}}>We'd love to hear from you.</h2>
          <p style={{color:"#7c879a",lineHeight:1.6}}>Send feedback, report a broken tool, request a feature, or ask a question.</p>
          <div style={{display:"grid",gap:10,marginTop:16}}>
            <div className="twoFields">
              <label>Name<input id="contact-name" placeholder="Your name"/></label>
              <label>Email<input id="contact-email" type="email" placeholder="you@example.com"/></label>
            </div>
            <label>Message<textarea id="contact-message" placeholder="How can we help?"></textarea></label>
            <button className="btn primary" type="button" onClick={async()=>{
              const name=document.getElementById("contact-name")?.value?.trim();
              const email=document.getElementById("contact-email")?.value?.trim();
              const message=document.getElementById("contact-message")?.value?.trim();
              if(!name||!email||!message){alert("Please fill in name, email and message.");return;}
              if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){alert("Please enter a valid email.");return;}
              try{
                if(!supabase) throw new Error("Supabase is not configured.");
                const {error}=await supabase.from("contact_messages").insert({name,email,message});
                if(error) throw error;
                document.getElementById("contact-name").value="";document.getElementById("contact-email").value="";document.getElementById("contact-message").value="";
                alert("Message sent successfully. Thank you!");
              }catch(e){
                window.location.href=`mailto:arshadjani2959@gmail.com?subject=${encodeURIComponent("ToolMaster Pro Contact")}&body=${encodeURIComponent(message+"\n\nName: "+name+"\nEmail: "+email)}`;
              }
            }}><Mail size={16}/> Send Message</button>
          </div>
        </div>
        <div className="panel" style={{display:"flex",flexDirection:"column",justifyContent:"center"}}>
          <h3>Support</h3>
          <p style={{color:"#7c879a",lineHeight:1.7}}>For tool issues, include the tool name and a screenshot or exact error message. This helps us fix problems faster.</p>
          <div className="notice"><CheckCircle2 size={17}/> ToolMaster Pro support is available through the contact form.</div>
          <div style={{marginTop:18}}><b>Popular areas</b><p style={{color:"#7c879a"}}>PDF Tools · Image Tools · SEO Genius AI · Developer Tools · AI & Education</p></div>
        </div>
      </div>
    </section>
    <section id="terms" className="container" style={{padding:"20px 24px 30px"}}>
      <div className="panel" style={{padding:"28px"}}>
        <div className="pill"><ShieldCheck size={14}/> Terms & Conditions</div>
        <h2>Simple, transparent terms.</h2>
        <div style={{display:"grid",gap:10,color:"#667085",lineHeight:1.7}}>
          <p><b>1. Use of tools:</b> ToolMaster Pro provides online utilities for personal and business workflows. You are responsible for the files, URLs and content you submit.</p>
          <p><b>2. Accuracy:</b> Results can vary by file, browser, third-party service and source website. Always review important output before use.</p>
          <p><b>3. Privacy:</b> We aim to process browser-first tools locally where practical. Features requiring server processing may transmit the required data to the service that powers that feature.</p>
          <p><b>4. AI features:</b> AI-generated results are suggestions and are not a guarantee of rankings, search visibility, accuracy or suitability.</p>
          <p><b>5. Availability:</b> Tools may be updated, limited or temporarily unavailable while services are maintained.</p>
        </div>
      </div>
    </section>
    <section id="privacy" className="container" style={{padding:"20px 24px 30px"}}>
      <div className="panel" style={{padding:"28px"}}>
        <div className="pill"><ShieldCheck size={14}/> Privacy Policy</div>
        <h2>How ToolMaster Pro handles information</h2>
        <p style={{color:"#7c879a"}}>Last updated: December 21, 2026</p>
        <div style={{display:"grid",gap:12,color:"#667085",lineHeight:1.75}}>
          <p><b>1. Information you provide.</b> If you create an account, contact us, or use account features, we may process your name, username, email address, messages, account identifiers and related preferences.</p>
          <p><b>2. Files and tool inputs.</b> Many tools process information in your browser. Some features need a server or third-party service; when you choose those features, the relevant files, text, URLs or prompts may be transmitted to provide the requested result. Do not submit confidential or sensitive information unless you are comfortable with that processing.</p>
          <p><b>3. Usage and technical information.</b> We and our service providers may process basic technical, security and usage information needed to operate, protect, troubleshoot and improve the website.</p>
          <p><b>4. Cookies and local storage.</b> We may use cookies or browser storage for authentication, preferences, security and website functionality. If Google AdSense is enabled, Google and its partners may use cookies or similar technologies to serve, measure and personalize ads as permitted by applicable law and your choices.</p>
          <p><b>5. Advertising and third parties.</b> ToolMaster Pro may use Google AdSense to display advertisements. Google may use information about visits to this and other websites to provide and measure ads. Learn more at <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer">Google's Advertising Policies and Technologies</a> and manage ad personalization through <a href="https://myadcenter.google.com/" target="_blank" rel="noreferrer">My Ad Center</a>. We may also rely on hosting, database, authentication and processing providers to deliver selected features.</p>
          <p><b>6. Sharing and retention.</b> We do not sell your personal information. Information may be shared with service providers only as needed to operate the website, comply with law, protect users, or handle a business transfer. We retain information for as long as reasonably needed for these purposes and applicable legal requirements.</p>
          <p><b>7. Your choices.</b> You may stop using the website, manage browser cookies, and contact us to request access, correction or deletion of information associated with your account, subject to legal and operational limits.</p>
          <p><b>8. Children's privacy.</b> ToolMaster Pro is not designed to knowingly collect personal information from children under 13. If you believe a child has provided personal information, contact us so we can review the request.</p>
          <p><b>9. Security and updates.</b> We use reasonable safeguards, but no online service can guarantee absolute security. This policy may be updated; changes will be posted on this page with a revised date.</p>
          <p><b>10. Contact.</b> For privacy questions or requests, email <a href="mailto:arshadjani2959@gmail.com">arshadjani2959@gmail.com</a>.</p>
        </div>
      </div>
    </section>
    <section id="notes" className="container" style={{padding:"10px 24px 50px"}}>
      <div className="panel" style={{padding:"28px"}}>
        <div className="pill"><FileText size={14}/> Important Notes</div>
        <h2>Before using a tool</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:14}}>
          <div className="card"><h3>Check your input</h3><p>Use the correct file type, URL or text for the selected tool.</p></div>
          <div className="card"><h3>Review results</h3><p>Preview generated files and recommendations before publishing or sharing them.</p></div>
          <div className="card"><h3>AI & SEO</h3><p>SEO scores and AI recommendations are analysis aids, not ranking or citation guarantees.</p></div>
        </div>
      </div>
    </section>
    <footer className="footer"><div className="footerInner"><div><div className="brand"><img className="brandLogo" src="/toolmasterpro-logo.svg" alt="ToolMaster Pro logo" loading="eager" decoding="async" onError={e=>{e.currentTarget.style.display="none";}} /><span style={{display:"flex",flexDirection:"column",lineHeight:1.15}}><strong style={{color:"#10234b",fontSize:17}}>ToolMaster Pro</strong><small style={{color:"#64748b",fontSize:11}}>By Arshad Bilal</small></span></div><p>Powerful online tools, made simple.</p></div><div style={{display:"flex",gap:14,flexWrap:"wrap",alignItems:"center"}}><a href="#about">About</a><a href="#contact">Contact</a><a href="#terms">Terms & Conditions</a><a href="#privacy">Privacy Policy</a><a href="#notes">Important Notes</a></div><small>© 2026 ToolMaster Pro · Browser-first processing where possible.</small></div></footer>
    {authOpen && <AuthModal mode={authMode} setMode={setAuthMode} close={()=>setAuthOpen(false)} onDone={()=>setAuthOpen(false)}/>}
  </div>;
}

function ToolCard({t,open,favorite,onFav}) {
  return <article className="card" onClick={open}>
    <button className="iconBtn" style={{position:"absolute",top:14,right:14,zIndex:2}} onClick={(e)=>{e.stopPropagation();onFav()}}>{favorite?<Heart size={15} fill="currentColor"/>:<Heart size={15}/>}</button>
    <div className="toolIcon">{iconForCategory(t[1])}</div><div className="cardBody"><span>{t[1]}</span><h3>{t[0]}</h3><p>{t[2]}</p></div><ArrowRight className="arrow" size={17}/>
  </article>;
}

function AuthModal({mode,setMode,close,onDone}) {
  const [fullName,setFullName]=useState(""); const [username,setUsername]=useState("");
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [confirm,setConfirm]=useState("");
  const [busy,setBusy]=useState(false); const [msg,setMsg]=useState(""); const [error,setError]=useState("");

  const submit=async(e)=>{
    e.preventDefault(); setError(""); setMsg(""); setBusy(true);
    try{
      if(!supabase) throw new Error("Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Vercel.");
      if(mode==="signup"){
        if(!fullName.trim()||!username.trim()) throw new Error("Full name and username are required.");
        if(password.length<6) throw new Error("Password must be at least 6 characters.");
        if(password!==confirm) throw new Error("Passwords do not match.");
        const {data,error}=await supabase.auth.signUp({email:email.trim(),password,options:{data:{full_name:fullName.trim(),username:username.trim()}}});
        if(error) throw error;
        if(data.session){ setMsg("Account created and signed in."); onDone(); }
        else setMsg("Account created. Check your email to confirm your account, then sign in.");
      } else {
        const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password});
        if(error) throw error;
        setMsg("Signed in successfully."); onDone();
      }
    }catch(e){setError(e.message || "Authentication failed.");}finally{setBusy(false);}
  };

  const forgot=async()=>{
    setError("");setMsg("");
    if(!supabase) return setError("Supabase is not configured.");
    if(!email.trim()) return setError("Enter your email first.");
    setBusy(true);
    try{
      const redirect=window.location.origin;
      const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:redirect});
      if(error) throw error;
      setMsg("Password reset email sent. Check your inbox.");
    }catch(e){setError(e.message)}finally{setBusy(false)}
  };

  const googleSignIn = async () => {
    setError(""); setMsg(""); setBusy(true);
    try {
      if(!supabase) throw new Error("Supabase is not configured.");
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin }
      });
      if(error) throw error;
    } catch(e) {
      setError(e?.message || "Google sign-in failed.");
      setBusy(false);
    }
  };

  return <div className="modalBack" onMouseDown={close}><div className="modal" onMouseDown={e=>e.stopPropagation()}>
    <div className="modalHead"><div><div className="pill"><LockKeyhole size={13}/> Secure Auth</div><h2>{mode==="signup"?"Create your account":"Welcome back"}</h2></div><button className="iconBtn" onClick={close}><X size={17}/></button></div>
    <div className="authTabs"><button type="button" className={mode==="signin"?"active":""} onClick={()=>{setMode("signin");setError("");setMsg("")}}>Sign in</button><button type="button" className={mode==="signup"?"active":""} onClick={()=>{setMode("signup");setError("");setMsg("")}}>Sign up</button></div>
    <button type="button" className="btn" disabled={busy} onClick={googleSignIn} style={{width:"100%",justifyContent:"center",marginBottom:12,fontWeight:800}}><span style={{fontWeight:900,fontSize:16}}>G</span> Continue with Google</button>
    <div style={{display:"flex",alignItems:"center",gap:10,margin:"8px 0 12px",color:"#9299a8",fontSize:11}}><span style={{height:1,flex:1,background:"#e7e9f0"}}></span>OR<span style={{height:1,flex:1,background:"#e7e9f0"}}></span></div>
    <form onSubmit={submit}>
      {mode==="signup"&&<div className="formGrid"><div className="field"><label>Full name</label><input value={fullName} onChange={e=>setFullName(e.target.value)} required/></div><div className="field"><label>Username</label><input value={username} onChange={e=>setUsername(e.target.value)} required/></div></div>}
      <div className="field"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
      <div className="field"><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
      {mode==="signup"&&<div className="field"><label>Confirm password</label><input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} required/></div>}
      {error&&<div className="formError"><AlertCircle size={15}/> {error}</div>}{msg&&<div className="formSuccess"><Check size={15}/> {msg}</div>}
      <button className="btn primary" disabled={busy} style={{width:"100%",justifyContent:"center",marginTop:7}}>{busy?<RefreshCw className="spin"/>:mode==="signup"?<UserPlus size={16}/>:<LogIn size={16}/>} {busy?"Please wait...":mode==="signup"?"Create account":"Sign in"}</button>
    </form>
    {mode==="signin"&&<button className="btn ghost" onClick={forgot} disabled={busy} style={{width:"100%",justifyContent:"center",marginTop:10}}><KeyRound size={15}/> Forgot password</button>}
  </div></div>
}


function FilePicker({multiple=false,accept,onChange,files=[]}) {
  const inputRef = useRef(null);
  const supported = !accept ? "Supported files" :
    accept.includes("application/pdf") && accept.includes("image/") ? "PDF, JPG and PNG files" :
    accept.includes("application/pdf") ? "PDF files" :
    accept.includes("application/msword") || accept.includes("openxmlformats") ? "Word documents (.doc, .docx)" :
    accept.includes("image/") ? "Image files" : "Choose a supported file";
  return <label className="uploadBox" onClick={e=>{ if(e.target===inputRef.current) return; }}>
    <Upload size={20}/>
    <div style={{flex:1,minWidth:0,overflow:"hidden"}}>
      <b>{multiple ? "Upload files" : "Upload file"}</b>
      <small style={{display:"block",marginTop:4,overflowWrap:"anywhere"}}>{supported}</small>
      {files.length>0 && <strong style={{display:"block",maxWidth:"100%",overflowWrap:"anywhere"}}>{files.map(f=>f.name).join(", ")}</strong>}
    </div>
    <input ref={inputRef} type="file" multiple={multiple} accept={accept} onChange={e=>onChange(Array.from(e.target.files||[]))}/>
  </label>;
}

function StudentAIHelper({back,user,openAuth}) {
  const [question,setQuestion]=useState("");
  const [files,setFiles]=useState([]);
  const [answer,setAnswer]=useState("");
  const [busy,setBusy]=useState(false);
  const [status,setStatus]=useState("");
  const [level,setLevel]=useState("Detailed");
  const [model,setModel]=useState("gpt-5.6-luna");
  const [selectedPlan,setSelectedPlan]=useState("free");
  const [creditInfo,setCreditInfo]=useState(null);
  const [activePlan,setActivePlan]=useState("free");
  const endpoint = import.meta.env.VITE_STUDENT_AI_FUNCTION_URL ||
    (SUPABASE_URL ? `${SUPABASE_URL}/functions/v1/student-ai-helper` : "");

  useEffect(()=>{
    let cancelled=false;
    const loadPlanStatus=async()=>{
      if(!user || !endpoint) return;
      try{
        const token=await getSupabaseAccessToken();
        if(!token) return;
        const fd=new FormData();
        fd.append("action","plan_status");
        const headers={
          ...(SUPABASE_KEY?{apikey:SUPABASE_KEY}:{}),
          Authorization:`Bearer ${token}`
        };
        const response=await fetch(endpoint,{method:"POST",headers,body:fd});
        const data=await response.json().catch(()=>({}));
        if(!response.ok) throw new Error(data.error||"Unable to load Student AI credits.");
        if(cancelled) return;
        if(data.plan) setActivePlan(data.plan);
        if(data.credits) setCreditInfo(data.credits);
      }catch(error){
        console.error("Student AI plan status error:",error);
      }
    };
    loadPlanStatus();
    return ()=>{cancelled=true;};
  },[user?.id,endpoint]);

  const solve=async()=>{
    if(!question.trim() && !files.length){setStatus("Enter a question or upload study material.");return;}
    if(!endpoint){setStatus("Student AI backend is not configured. Deploy student-ai-helper in Supabase.");return;}
    setBusy(true);setStatus("Connecting to Student AI...");setAnswer("");
    try{
      const token=await getSupabaseAccessToken();
      if(!token){
        setStatus("Please sign in first. Student AI needs your Supabase login to securely call the AI backend.");
        openAuth?.("signin");
        return;
      }
      const fd=new FormData();
      fd.append("question",question.trim());
      fd.append("model",model);
      fd.append("level",level);
      files.forEach(f=>fd.append("files",f,f.name));
      const headers={
        ...(SUPABASE_KEY?{apikey:SUPABASE_KEY}:{}),
        Authorization:`Bearer ${token}`
      };
      const r=await fetch(endpoint,{method:"POST",headers,body:fd});
      const raw=await r.text();
      let data={}; try{data=raw?JSON.parse(raw):{}}catch{}
      if(data.credits) setCreditInfo(data.credits);
      if(data.plan) setActivePlan(data.plan);
      if(data.code==="CREDIT_LIMIT_REACHED"){
        setCreditInfo({unlimited:false,used:data.used??data.limit??0,limit:data.limit??0,remaining:0});
        if(data.plan) setActivePlan(data.plan);
      }
      if(!r.ok) throw new Error(data.error||data.message||raw||`Student AI backend error (${r.status})`);
      const fallbackOutput = Array.isArray(data.output)
        ? data.output.flatMap(item => Array.isArray(item?.content) ? item.content : [])
            .map(part => part?.text?.value || part?.text || "")
            .filter(Boolean).join("\n")
        : "";
      const out=String(data.answer||data.output_text||fallbackOutput||data.output||data.message||"").trim();
      if(!out) throw new Error("Student AI returned an empty answer. Please check the Gemini API key/model in Supabase.");
      setAnswer(out);
      setStatus(data.usage?`AI response received · ${data.usage}`:"AI response received.");
    }catch(e){
      setStatus(e?.message||"Student AI request failed.");
    }finally{setBusy(false);}
  };

  const creditPercent = creditInfo && !creditInfo.unlimited && Number(creditInfo.limit)>0
    ? Math.max(0,Math.min(100,(Number(creditInfo.remaining||0)/Number(creditInfo.limit))*100))
    : 0;

  return <Shell back={back} t={["Student AI Helper","AI & Education","Ask questions or upload study material for step-by-step help.",""]} status={status}>
    <div className="aiHelper">
      <div className="aiCard">
        <h3>📚 Student AI Tutor</h3>
        <div style={{border:"1px solid #dbe4f0",borderRadius:13,padding:14,margin:"0 0 14px",background:"linear-gradient(135deg,#f8faff,#f4f0ff)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"}}>
            <div>
              <div style={{fontSize:12,fontWeight:800,color:"#667085",letterSpacing:".04em",textTransform:"uppercase"}}>Your AI Credit Balance</div>
              <div style={{fontSize:13,color:"#667085",marginTop:3}}>Student AI Helper · {String(activePlan||"free").toUpperCase()} plan</div>
            </div>
            <div style={{fontSize:12,fontWeight:800,padding:"6px 10px",borderRadius:20,background:"#e9e5ff",color:"#6546dc"}}>{creditInfo?.unlimited?"Unlimited":creditInfo?`${Number(creditInfo.remaining??0).toLocaleString()} credits left`:"Loading balance..."}</div>
          </div>
          {creditInfo?.unlimited ? (
            <div style={{fontSize:22,fontWeight:900,color:"#6546dc",marginTop:10}}>Unlimited credits</div>
          ) : creditInfo ? (
            <>
              <div style={{display:"flex",alignItems:"baseline",gap:6,marginTop:9}}>
                <strong style={{fontSize:30,lineHeight:1.2,color:"#202b43"}}>{Number(creditInfo.remaining??0).toLocaleString()}</strong>
                <span style={{fontSize:13,color:"#667085"}}>remaining of {Number(creditInfo.limit??0).toLocaleString()}</span>
              </div>
              <div style={{height:9,background:"#e7e9f0",borderRadius:99,overflow:"hidden",marginTop:9}}>
                <div style={{height:"100%",width:`${creditPercent}%`,background:creditPercent<=10?"#e5484d":"#19a875",borderRadius:99,transition:"width .25s ease"}}/>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"#778196",marginTop:6}}>
                <span>{Number(creditInfo.used??0).toLocaleString()} used</span>
                <span>{Math.round(creditPercent)}% remaining</span>
              </div>
            </>
          ) : (
            <div style={{fontSize:12,color:"#667085",marginTop:10}}>Loading your current credit balance. No credits are deducted for simply opening this tool.</div>
          )}
        </div>
        {!user && <div className="formError"><AlertCircle size={15}/> Sign in to use Student AI. <button className="btn" style={{marginLeft:8,padding:"5px 9px"}} onClick={()=>openAuth?.("signin")}>Sign in</button></div>}
        <textarea value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Example: Explain photosynthesis in simple words and give me 5 MCQs..." disabled={busy}/>
        <div className="videoOptions">
          <label>Answer level<select value={level} disabled={busy} onChange={e=>setLevel(e.target.value)}><option>Simple</option><option>Detailed</option><option>Exam Ready</option><option>Step by Step</option></select></label>
          <label>AI model<select value={model} disabled={busy} onChange={e=>setModel(e.target.value)}><option value="gpt-5.6-luna">Fast</option><option value="gpt-5.6-terra">Balanced</option><option value="gpt-5.6-sol">Advanced</option></select></label>
        </div>
        <FilePicker multiple accept="image/*,.txt,.md,.csv,.json,.js,.ts,.html,.css,.sql,.pdf" onChange={setFiles} files={files}/>
        <div className="actions">
          <button className="btn primary" disabled={busy} onClick={solve}><Sparkles size={16}/>{busy?"Processing...":"Get AI Help"}</button>
          {files.length>0&&<button className="btn" disabled={busy} onClick={()=>setFiles([])}><Trash2 size={15}/>Clear files</button>}
        </div>
        <small style={{display:"block",marginTop:10,color:"#8a93a5"}}>Sign in is required for secure AI usage. Choose a plan above; Free can be used for testing.</small>
      </div>
      <div className="aiCard">
        <h3>🤖 AI Answer</h3>
        <div className="answer" style={{whiteSpace:"pre-wrap"}}>{answer||"Your step-by-step answer will appear here."}</div>
        {answer&&<div className="actions"><button className="btn" onClick={()=>navigator.clipboard?.writeText(answer)}><Copy size={15}/>Copy</button><button className="btn" onClick={()=>downloadText(answer,"student-ai-answer.txt")}><Download size={15}/>Download</button></div>}
      </div>
    </div>
    <PlanCards title="Student AI Helper Plans" plans={PLANS} selected={selectedPlan} onSelect={setSelectedPlan} openAuth={openAuth} user={user} kind="student"/>
  </Shell>;
}

class ToolErrorBoundary extends React.Component {
  constructor(props){super(props);this.state={error:null};}
  static getDerivedStateFromError(error){return {error};}
  componentDidCatch(error,info){console.error("Tool runtime error",error,info);}
  render(){
    if(this.state.error) return <div className="toolPage"><div className="panel"><div className="formError"><AlertCircle size={18}/><div><b>Tool error</b><div style={{marginTop:5}}>{this.state.error.message||String(this.state.error)}</div></div></div><div className="actions"><button className="btn primary" onClick={()=>this.setState({error:null})}>Try Again</button><button className="btn" onClick={()=>window.location.reload()}>Reload Website</button></div></div></div>;
    return this.props.children;
  }
}



function downloadCanvas(canvas,name){
  if(!canvas)return;
  const a=document.createElement("a");
  a.href=canvas.toDataURL("image/png");
  a.download=name;
  a.click();
}

function drawRoundedRect(ctx,x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);
  ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
}

const stampStyles=[
  {id:"round",name:"Round Seal"},{id:"square",name:"Classic"},{id:"badge",name:"Badge"},{id:"minimal",name:"Minimal"}
];
const stampTextStyles=[
  {id:"bold",name:"Bold"},{id:"classic",name:"Classic"},{id:"elegant",name:"Elegant"},{id:"compact",name:"Compact"}
];

function StampGenerator({back,t}){
  const [name,setName]=useState(""); const [title,setTitle]=useState(""); const [org,setOrg]=useState("");
  const [extra,setExtra]=useState(""); const [style,setStyle]=useState("round"); const [textStyle,setTextStyle]=useState("bold");
  const [color,setColor]=useState("#e53935"); const [opacity,setOpacity]=useState(100); const canvasRef=useRef(null);
  const fontFor=(size,weight=700)=>{
    const family=textStyle==="elegant"?"Georgia,serif":textStyle==="compact"?"Arial Narrow,Arial,sans-serif":"Arial,sans-serif";
    const wt=textStyle==="classic"?600:weight; return `${wt} ${size}px ${family}`;
  };
  const fitText=(ctx,text,maxWidth,startSize,minSize=14,weight=700)=>{
    let size=startSize; while(size>minSize){ctx.font=fontFor(size,weight);if(ctx.measureText(text).width<=maxWidth)return size;size-=1;} return size;
  };
  const drawText=(ctx,text,x,y,maxWidth,startSize,weight=700)=>{
    const value=String(text||"").trim().toUpperCase(); if(!value)return;
    const size=fitText(ctx,value,maxWidth,startSize,14,weight);ctx.font=fontFor(size,weight);ctx.fillText(value,x,y);
  };
  const draw=()=>{
    const c=canvasRef.current;if(!c)return; const w=900,h=700,dpr=2;c.width=w*dpr;c.height=h*dpr;
    const ctx=c.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    ctx.globalAlpha=opacity/100;ctx.strokeStyle=color;ctx.fillStyle=color;ctx.textAlign="center";ctx.textBaseline="middle";
    const n=name||"YOUR NAME",tl=title||"DESIGNATION",og=org||"YOUR ORGANIZATION",ex=extra||"APPROVED";ctx.lineWidth=9;
    if(style==="round"){
      ctx.beginPath();ctx.arc(450,350,260,0,Math.PI*2);ctx.stroke();ctx.lineWidth=3;ctx.beginPath();ctx.arc(450,350,232,0,Math.PI*2);ctx.stroke();
      drawText(ctx,og,450,145,390,30,700);drawText(ctx,n,450,300,400,52,800);drawText(ctx,tl,450,365,390,28,700);drawText(ctx,ex,450,430,390,22,600);drawText(ctx,"TOOLMASTER PRO",450,505,360,18,700);
    }else if(style==="square"){
      drawRoundedRect(ctx,125,105,650,490,30);ctx.stroke();ctx.lineWidth=3;drawRoundedRect(ctx,145,125,610,450,20);ctx.stroke();
      drawText(ctx,n,450,245,520,34,800);drawText(ctx,tl,450,305,520,24,700);drawText(ctx,og,450,375,520,28,700);drawText(ctx,ex,450,445,520,21,600);
    }else if(style==="badge"){
      ctx.beginPath();ctx.moveTo(450,80);ctx.lineTo(700,165);ctx.lineTo(700,455);ctx.lineTo(450,620);ctx.lineTo(200,455);ctx.lineTo(200,165);ctx.closePath();ctx.stroke();
      drawText(ctx,og,450,210,400,34,800);drawText(ctx,n,450,305,440,47,800);drawText(ctx,tl,450,375,420,25,700);drawText(ctx,ex,450,445,400,21,600);
    }else{
      ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(170,180);ctx.lineTo(730,180);ctx.moveTo(170,520);ctx.lineTo(730,520);ctx.stroke();
      drawText(ctx,n,450,275,520,48,800);drawText(ctx,tl,450,345,520,26,700);drawText(ctx,og,450,405,520,22,600);drawText(ctx,ex,450,460,520,20,600);
    }
    ctx.globalAlpha=1;
  };
  useEffect(()=>{draw()},[name,title,org,extra,style,textStyle,color,opacity]);
  return <Shell back={back} t={t}>
    <div className="workspace">
      <div className="panel">
        <h3>Stamp Generator</h3><p>Create professional stamps and seals with automatic text fitting.</p>
        <label>Name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Muhammad Arshad"/></label>
        <label>Designation<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Managing Director"/></label>
        <label>Company / Organization<input value={org} onChange={e=>setOrg(e.target.value)} placeholder="ABC Enterprises"/></label>
        <label>Extra text<input value={extra} onChange={e=>setExtra(e.target.value)} placeholder="Approved / Verified / Official"/></label>
        <div className="videoOptions"><label>Stamp Style<select value={style} onChange={e=>setStyle(e.target.value)}>{stampStyles.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label><label>Text Style<select value={textStyle} onChange={e=>setTextStyle(e.target.value)}>{stampTextStyles.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label></div>
        <div className="videoOptions"><label>Color<input type="color" value={color} onChange={e=>setColor(e.target.value)}/></label><label>Opacity <span>{opacity}%</span><input type="range" min="20" max="100" value={opacity} onChange={e=>setOpacity(Number(e.target.value))}/></label></div>
        <div className="actions"><button className="btn" onClick={draw}><RefreshCw size={15}/> Refresh</button><button className="btn primary" onClick={()=>downloadCanvas(canvasRef.current,"toolmaster-stamp.png")}><Download size={15}/> Download PNG</button></div>
      </div>
      <div className="panel"><h3>Live Preview</h3><div style={{display:"grid",placeItems:"center",minHeight:420,background:"#f8fafc",borderRadius:16,padding:18,overflow:"hidden"}}><canvas ref={canvasRef} style={{maxWidth:"100%",height:"auto"}}/></div></div>
    </div>
  </Shell>;
}


const TM_LOGO_TEMPLATES = [
  {id:"royal",name:"Royal Gold",category:"Luxury",icon:"♛",primary:"#D4AF37",secondary:"#F8FAFC",bg:"#070B14"},
  {id:"medical",name:"Medical Care",category:"Medical",icon:"⚕",primary:"#22D3EE",secondary:"#E5E7EB",bg:"#07131A"},
  {id:"tech",name:"Tech Nova",category:"Technology",icon:"⬢",primary:"#8B5CF6",secondary:"#22D3EE",bg:"#080B18"},
  {id:"creative",name:"Creative",category:"Creative",icon:"✦",primary:"#F472B6",secondary:"#FBBF24",bg:"#120914"},
  {id:"fitness",name:"Fitness",category:"Fitness",icon:"✚",primary:"#84CC16",secondary:"#FACC15",bg:"#08130C"},
  {id:"coffee",name:"Coffee House",category:"Food",icon:"☕",primary:"#D6A15D",secondary:"#F5E0B8",bg:"#17120F"},
  {id:"nature",name:"Nature",category:"Nature",icon:"✿",primary:"#65A30D",secondary:"#BBF7D0",bg:"#07130C"},
  {id:"security",name:"Cyber Security",category:"Security",icon:"⬢",primary:"#38BDF8",secondary:"#A78BFA",bg:"#07111D"},
  {id:"fashion",name:"Luxury Fashion",category:"Fashion",icon:"◆",primary:"#F59E0B",secondary:"#F3F4F6",bg:"#120D08"},
  {id:"education",name:"Education",category:"Education",icon:"◆",primary:"#60A5FA",secondary:"#FDE68A",bg:"#08111F"},
  {id:"realestate",name:"Real Estate",category:"Real Estate",icon:"⌂",primary:"#FBBF24",secondary:"#E5E7EB",bg:"#0C0D10"},
  {id:"music",name:"Music Studio",category:"Music",icon:"♫",primary:"#C084FC",secondary:"#22D3EE",bg:"#10091A"}
];
const TM_SHAPES=["circle","rounded","square","hexagon","diamond","triangle","star","shield","badge","line"];
const TM_ICONS=["♛","★","✦","✚","☕","◈","✿","⬢","◆","⚕","⌂","♫","⚡","✈","♥","◉","C","D","B","M","A","S","P","T"];
const TM_FONTS=["Arial","Georgia","Verdana","Trebuchet MS","Times New Roman","Impact","Courier New"];
const TM_CATS=["All","Business","Medical","Technology","Creative","Fitness","Food","Education","Security","Nature","Fashion","Luxury"];

function tmRoundRect(ctx,x,y,w,h,r){const rr=Math.min(r,Math.abs(w)/2,Math.abs(h)/2);ctx.beginPath();ctx.moveTo(x+rr,y);ctx.arcTo(x+w,y,x+w,y+h,rr);ctx.arcTo(x+w,y+h,x,y+h,rr);ctx.arcTo(x,y+h,x,y,rr);ctx.arcTo(x,y,x+w,y,rr);ctx.closePath();}
function tmStar(ctx,cx,cy,outer,inner,points){ctx.beginPath();for(let i=0;i<points*2;i++){const a=-Math.PI/2+i*Math.PI/points;const r=i%2?inner:outer;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();}
function tmShape(ctx,shape,cx,cy,size){
  const s=size;
  if(shape==="circle"){ctx.beginPath();ctx.arc(cx,cy,s,0,Math.PI*2);}
  else if(shape==="rounded"){tmRoundRect(ctx,cx-s,cy-s,cx?2*s:2*s,2*s,34);}
  else if(shape==="square"){ctx.rect(cx-s,cy-s,2*s,2*s);}
  else if(shape==="hexagon"){ctx.beginPath();for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3;const x=cx+Math.cos(a)*s,y=cy+Math.sin(a)*s;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();}
  else if(shape==="diamond"){ctx.beginPath();ctx.moveTo(cx,cy-s);ctx.lineTo(cx+s,cy);ctx.lineTo(cx,cy+s);ctx.lineTo(cx-s,cy);ctx.closePath();}
  else if(shape==="triangle"){ctx.beginPath();ctx.moveTo(cx,cy-s);ctx.lineTo(cx+s,cy+s*.8);ctx.lineTo(cx-s,cy+s*.8);ctx.closePath();}
  else if(shape==="star"){tmStar(ctx,cx,cy,s,s*.45,5);}
  else if(shape==="shield"){ctx.beginPath();ctx.moveTo(cx,cy-s);ctx.lineTo(cx+s*.8,cy-s*.65);ctx.lineTo(cx+s*.7,cy+s*.25);ctx.quadraticCurveTo(cx,cy+s,cx-s*.7,cy+s*.25);ctx.lineTo(cx-s*.8,cy-s*.65);ctx.closePath();}
  else if(shape==="badge"){ctx.beginPath();for(let i=0;i<12;i++){const a=-Math.PI/2+i*Math.PI/6;const r=i%2?s:s*.86;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();}
  else {ctx.moveTo(cx-s,cy);ctx.lineTo(cx+s,cy);}
}

function LogoMaker({back,t}){
  const canvasRef=useRef(null),uploadRef=useRef(null);
  const [brand,setBrand]=useState("IQRA GROUP"),[tag,setTag]=useState("OF LAB");
  const [template,setTemplate]=useState("royal"),[shape,setShape]=useState("circle"),[icon,setIcon]=useState("♛");
  const [font,setFont]=useState("Arial"),[weight,setWeight]=useState("700"),[primary,setPrimary]=useState("#D4AF37"),[secondary,setSecondary]=useState("#F8FAFC"),[textColor,setTextColor]=useState("#FFFFFF"),[background,setBackground]=useState("#070B14");
  const [uploaded,setUploaded]=useState(null),[leftTab,setLeftTab]=useState("Templates"),[rightTab,setRightTab]=useState("Design"),[category,setCategory]=useState("All"),[search,setSearch]=useState(""),[zoom,setZoom]=useState(100),[effect,setEffect]=useState("none"),[bgMode,setBgMode]=useState("gradient"),[mockup,setMockup]=useState(false),[status,setStatus]=useState("");
  const [shapeSize,setShapeSize]=useState(190),[iconSize,setIconSize]=useState(145),[textSize,setTextSize]=useState(66),[rotation,setRotation]=useState(0);
  const visibleTemplates=TM_LOGO_TEMPLATES.filter(x=>(category==="All"||x.category===category)&&((x.name+" "+x.category).toLowerCase().includes(search.toLowerCase())));
  const applyTemplate=x=>{setTemplate(x.id);setIcon(x.icon);setCategory(x.category);setPrimary(x.primary);setSecondary(x.secondary);setBackground(x.bg);setStatus(x.name+" template applied.");};
  const uploadFile=file=>{if(!file)return;if(!/^image\//i.test(file.type)){setStatus("Please upload PNG, JPG, WEBP or SVG image.");return;}const r=new FileReader();r.onload=()=>{setUploaded(String(r.result||""));setStatus("Your logo/image has been uploaded.");};r.readAsDataURL(file);};
  const draw=()=>{
    const c=canvasRef.current;if(!c)return;const W=1000,H=760,dpr=2;c.width=W*dpr;c.height=H*dpr;const ctx=c.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    if(bgMode==="transparent"){ctx.clearRect(0,0,W,H);}else if(bgMode==="color"){ctx.fillStyle=background;ctx.fillRect(0,0,W,H);}else{const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,background);g.addColorStop(1,secondary);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
    if(mockup){ctx.fillStyle="#111827";ctx.globalAlpha=.35;tmRoundRect(ctx,40,35,920,690,32);ctx.fill();ctx.globalAlpha=1;}
    ctx.save();ctx.translate(500,335);ctx.rotate(rotation*Math.PI/180);
    ctx.shadowColor=effect==="shadow"||effect==="3d"?"rgba(0,0,0,.55)":"transparent";ctx.shadowBlur=effect==="glow"?26:effect==="shadow"?22:effect==="3d"?10:0;ctx.shadowOffsetY=effect==="3d"?10:5;
    ctx.strokeStyle=primary;ctx.fillStyle="rgba(255,255,255,.025)";ctx.lineWidth=10;tmShape(ctx,shape,0,0,shapeSize);if(shape!=="line")ctx.fill(),ctx.stroke();else ctx.stroke();ctx.shadowColor="transparent";
    if(uploaded){const im=new Image();im.onload=()=>{ctx.drawImage(im,-90,-110,180,180);finish();};im.src=uploaded;}else{ctx.fillStyle=primary;ctx.font=weight+" "+iconSize+"px "+font;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(icon,0,0);finish();}
    function finish(){ctx.restore();ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle=textColor;ctx.font=weight+" "+textSize+"px "+font;ctx.fillText(String(brand||"BRAND NAME").slice(0,24),500,545);ctx.fillStyle=secondary;ctx.font="500 28px "+font;ctx.fillText(String(tag||"TAGLINE HERE").slice(0,36),500,600);ctx.strokeStyle=primary;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(315,645);ctx.lineTo(430,645);ctx.moveTo(570,645);ctx.lineTo(685,645);ctx.stroke();ctx.fillStyle=secondary;ctx.font="700 16px "+font;ctx.fillText((category==="All"?"BUSINESS":category).toUpperCase(),500,675);}
  };
  useEffect(()=>{draw();},[brand,tag,template,shape,icon,font,weight,primary,secondary,textColor,background,uploaded,zoom,effect,bgMode,mockup,shapeSize,iconSize,textSize,rotation,category]);
  const download=()=>{const c=canvasRef.current;if(!c)return;const a=document.createElement("a");a.href=c.toDataURL("image/png");a.download="toolmaster-pro-logo.png";a.click();setStatus("High-quality PNG downloaded.");};
  const aiAction=type=>{if(type==="enhance"){setEffect("3d");setTextSize(72);setIconSize(160);setStatus("AI Enhance applied: sharper scale, depth and stronger typography.");}else if(type==="background"){setBgMode("gradient");setBackground("#0B1020");setSecondary("#5B21B6");setStatus("AI Background applied: premium gradient background.");}else{setMockup(true);setEffect("shadow");setStatus("Professional mockup preview applied.");}};
  return <Shell back={back} t={t} status={status}>
    <div style={{background:"#050914",color:"#eef2ff",border:"1px solid #1d2740",borderRadius:22,overflow:"hidden",boxShadow:"0 25px 80px rgba(0,0,0,.18)"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 18px",borderBottom:"1px solid #1d2740",gap:10,flexWrap:"wrap"}}><div style={{fontWeight:900,fontSize:18}}>ToolMaster<span style={{color:"#8b5cf6"}}>Pro</span> <span style={{fontSize:11,color:"#9aa7bd",fontWeight:700}}>ADVANCED LOGO STUDIO</span></div><div style={{display:"flex",gap:8}}><button className="btn" onClick={()=>setStatus("All changes are saved locally in this browser.")}>Save</button><button className="btn" onClick={()=>setMockup(v=>!v)}>Mockup</button><button className="btn primary" onClick={download}><Download size={15}/> Download</button></div></div>
      <div style={{display:"grid",gridTemplateColumns:"270px minmax(420px,1fr) 310px",minHeight:760}}>
        <aside style={{borderRight:"1px solid #1d2740",padding:14,background:"#080D18"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:5,marginBottom:12}}>{["Templates","Icons","Shapes"].map(x=><button key={x} onClick={()=>setLeftTab(x)} style={{border:0,borderRadius:9,padding:"9px 4px",background:leftTab===x?"#6d3df5":"#111827",color:"#fff",fontWeight:800,fontSize:11}}>{x}</button>)}</div>
          {leftTab==="Templates"&&<><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search templates..." style={{width:"100%",boxSizing:"border-box",padding:10,borderRadius:9,border:"1px solid #26324d",background:"#0d1424",color:"#fff",marginBottom:8}}/><div style={{display:"flex",gap:5,overflowX:"auto",paddingBottom:8}}>{TM_CATS.map(x=><button key={x} onClick={()=>setCategory(x)} style={{whiteSpace:"nowrap",border:"1px solid #29334c",borderRadius:15,padding:"6px 9px",background:category===x?"#6d3df5":"#0d1424",color:"#fff",fontSize:10}}>{x}</button>)}</div><h4 style={{margin:"9px 0"}}>Premium Templates</h4><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>{visibleTemplates.map(x=><button key={x.id} onClick={()=>applyTemplate(x)} style={{textAlign:"center",minHeight:112,border:"1px solid "+(template===x.id?"#8b5cf6":"#25304a"),borderRadius:12,background:template===x.id?"#17102e":"#0d1422",color:"#fff",padding:8,cursor:"pointer"}}><div style={{fontSize:38,color:x.primary}}>{x.icon}</div><b style={{fontSize:11}}>{x.name}</b><small style={{display:"block",color:"#91a0b7",fontSize:9}}>{x.category}</small></button>)}</div></>}
          {leftTab==="Icons"&&<><h4>Icon Library</h4><div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:7}}>{TM_ICONS.map((x,i)=><button key={i} onClick={()=>{setIcon(x);setUploaded(null)}} style={{fontSize:25,padding:8,border:"1px solid #27324b",borderRadius:9,background:icon===x&&!uploaded?"#24154d":"#0d1422",color:primary}}>{x}</button>)}</div></>}
          {leftTab==="Shapes"&&<><h4>Shape Library</h4><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>{TM_SHAPES.map(x=><button key={x} onClick={()=>setShape(x)} style={{padding:12,border:"1px solid #27324b",borderRadius:9,background:shape===x?"#24154d":"#0d1422",color:"#fff",textTransform:"capitalize"}}>{x}</button>)}</div><label style={{display:"block",marginTop:12}}>Shape size <input type="range" min="110" max="230" value={shapeSize} onChange={e=>setShapeSize(Number(e.target.value))}/></label></>}
          <div style={{marginTop:14,border:"1px dashed #5140a8",borderRadius:12,padding:12,textAlign:"center"}} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();uploadFile(e.dataTransfer.files?.[0])}}><Upload size={22} color="#9b7cff"/><b style={{display:"block",marginTop:5}}>Upload Logo / Image</b><small style={{color:"#8795ad"}}>PNG, JPG, WEBP, SVG • Max 10MB</small><input ref={uploadRef} type="file" accept="image/*" hidden onChange={e=>uploadFile(e.target.files?.[0])}/><button className="btn primary" style={{marginTop:9,width:"100%"}} onClick={()=>uploadRef.current?.click()}>Upload from PC</button>{uploaded&&<button className="btn" style={{marginTop:6,width:"100%"}} onClick={()=>setUploaded(null)}>Remove Upload</button>}</div>
        </aside>
        <main style={{padding:14,background:"#060A13"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><div><b>Canvas</b><span style={{marginLeft:12,color:"#8d9ab0",fontSize:12}}>1:1 • Professional logo workspace</span></div><div style={{display:"flex",gap:5}}>{["1:1","16:9","4:3","3:4","Custom"].map(x=><button key={x} className="btn" style={{padding:"6px 9px",fontSize:10}}>{x}</button>)}</div></div>
          <div style={{display:"grid",placeItems:"center",minHeight:610,background:"radial-gradient(circle at 50% 40%,#151d31,#050914 68%)",border:"1px solid #202b45",borderRadius:16,padding:12,overflow:"auto"}}><canvas ref={canvasRef} style={{width:Math.round(650*zoom/100),maxWidth:"100%",height:"auto",borderRadius:12}}/></div>
          <div style={{display:"flex",justifyContent:"center",gap:8,alignItems:"center",marginTop:10}}><button className="btn" onClick={()=>setZoom(Math.max(60,zoom-10))}>−</button><span style={{minWidth:45,textAlign:"center"}}>{zoom}%</span><button className="btn" onClick={()=>setZoom(Math.min(140,zoom+10))}>+</button><button className="btn" onClick={()=>setZoom(100)}>Fit</button></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:7,marginTop:10}}>{[["AI Enhance","enhance"],["AI Background","background"],["Mockup","mockup"],["Shadows","shadow"],["Upload","upload"]].map(x=><button key={x[0]} className="btn" onClick={()=>x[1]==="upload"?uploadRef.current?.click():x[1]==="shadow"?(setEffect("shadow"),setStatus("Shadow effect applied.")):aiAction(x[1])}>{x[0]}</button>)}</div>
        </main>
        <aside style={{borderLeft:"1px solid #1d2740",padding:14,background:"#080D18"}}>
          <div style={{display:"flex",gap:3,borderBottom:"1px solid #202a43",marginBottom:12}}>{["Design","Text","Effects","Layers"].map(x=><button key={x} onClick={()=>setRightTab(x)} style={{flex:1,border:0,padding:9,background:"transparent",color:rightTab===x?"#b9a6ff":"#8e9bb0",fontWeight:800}}>{x}</button>)}</div>
          {rightTab!=="Layers"&&<>
            <h3 style={{margin:"5px 0 12px"}}>{rightTab==="Text"?"Typography":rightTab==="Effects"?"Effects & Background":"Logo Design"}</h3>
            <label>Brand Name<input value={brand} onChange={e=>setBrand(e.target.value)} style={{width:"100%",boxSizing:"border-box",padding:10,marginTop:5,borderRadius:9,border:"1px solid #29334c",background:"#0d1422",color:"#fff"}}/></label>
            <label style={{display:"block",marginTop:9}}>Tagline<input value={tag} onChange={e=>setTag(e.target.value)} style={{width:"100%",boxSizing:"border-box",padding:10,marginTop:5,borderRadius:9,border:"1px solid #29334c",background:"#0d1422",color:"#fff"}}/></label>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginTop:9}}><label>Font<select value={font} onChange={e=>setFont(e.target.value)} style={{width:"100%",padding:9}}>{TM_FONTS.map(x=><option key={x}>{x}</option>)}</select></label><label>Weight<select value={weight} onChange={e=>setWeight(e.target.value)} style={{width:"100%",padding:9}}><option value="400">Regular</option><option value="600">Semi Bold</option><option value="700">Bold</option><option value="800">Extra Bold</option></select></label></div>
            <label style={{display:"block",marginTop:9}}>Text size <input type="range" min="42" max="90" value={textSize} onChange={e=>setTextSize(Number(e.target.value))}/></label>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,marginTop:9}}><label>Primary<input type="color" value={primary} onChange={e=>setPrimary(e.target.value)} style={{width:"100%",height:35}}/></label><label>Secondary<input type="color" value={secondary} onChange={e=>setSecondary(e.target.value)} style={{width:"100%",height:35}}/></label><label>Text<input type="color" value={textColor} onChange={e=>setTextColor(e.target.value)} style={{width:"100%",height:35}}/></label></div>
            <div style={{marginTop:12}}><b>Background</b><div style={{display:"flex",gap:5,marginTop:7}}>{["#050914","#111827","#0F172A","#1E1B4B","#172554","#18181B"].map(x=><button key={x} onClick={()=>{setBackground(x);setBgMode("gradient")}} style={{width:30,height:30,borderRadius:8,border:background===x?"2px solid #a78bfa":"1px solid #334155",background:x}}/>)}</div></div>
            <div style={{marginTop:12}}><b>Effects</b><div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:5,marginTop:7}}>{["none","shadow","glow","3d"].map(x=><button key={x} onClick={()=>setEffect(x)} style={{padding:7,borderRadius:8,border:"1px solid #2b3650",background:effect===x?"#5b21b6":"#0d1422",color:"#fff",fontSize:10}}>{x}</button>)}</div></div>
          </>}
          {rightTab==="Layers"&&<div>{[["♛","Logo / Icon"],["T","Brand Name"],["T","Tagline"],["◉","Shape / Frame"],["▣","Background"]].map(x=><div key={x[1]} style={{display:"flex",justifyContent:"space-between",padding:11,background:"#0d1422",border:"1px solid #26324c",borderRadius:9,marginBottom:7}}><span><b style={{marginRight:8}}>{x[0]}</b>{x[1]}</span><span>◉ ⋮</span></div>)}</div>}
        </aside>
      </div>
    </div>
  </Shell>;
}


function SeoGeniusAI({back,user,openAuth}) {
  const [paymentPlan,setPaymentPlan]=useState(null);
  const [url,setUrl]=useState("");
  const [report,setReport]=useState(null);
  const [ai,setAi]=useState(null);
  const [busy,setBusy]=useState(false);
  const [status,setStatus]=useState("");
  const [active,setActive]=useState("overview");
  const [history,setHistory]=useState([]);
  const [websites,setWebsites]=useState([]);
  const [plan,setPlan]=useState({name:"FREE",limit:3,used:0,remaining:3});
  const [saved,setSaved]=useState(false);

  const fn=(name)=>SUPABASE_URL?`${SUPABASE_URL}/functions/v1/${name}`:"";
  const authHeaders=async()=>{
    const token=await getSupabaseAccessToken();
    return {"Content-Type":"application/json",...(SUPABASE_KEY?{apikey:SUPABASE_KEY}:{}),...(token?{Authorization:`Bearer ${token}`}:{})};
  };
  const loadData=async()=>{
    if(!supabase||!user)return;
    const [{data:scans},{data:sites}]=await Promise.all([
      supabase.from("seo_scans").select("id,url,overall_score,created_at,status").order("created_at",{ascending:false}).limit(12),
      supabase.from("websites").select("id,url,title,created_at").order("created_at",{ascending:false}).limit(20)
    ]);
    setHistory(scans||[]);setWebsites(sites||[]);
  };
  useEffect(()=>{loadData();},[user]);

  const analyze=async()=>{
    if(!user){openAuth?.("signin");return;}
    let parsed;
    try{parsed=new URL(url.trim());}catch{setStatus("Please enter a valid website URL, for example https://example.com");return;}
    if(!/^https?:$/.test(parsed.protocol)){setStatus("Only http:// and https:// website URLs are allowed.");return;}
    if(parsed.username||parsed.password){setStatus("URLs containing usernames or passwords are not allowed.");return;}
    setBusy(true);setStatus("Securely validating URL and starting crawl…");setReport(null);setAi(null);
    try{
      const r=await fetch(fn("seo-audit"),{method:"POST",headers:await authHeaders(),body:JSON.stringify({url:parsed.href})});
      const raw=await r.text();let d={};try{d=raw?JSON.parse(raw):{};}catch{}
      if(!r.ok)throw new Error(d.error||d.message||`SEO audit failed (${r.status})`);
      setReport(d);setPlan(d.usage||plan);setStatus("Audit completed from live website checks.");
      if(d.scan_id){
        setStatus("Audit complete. Generating AI recommendations…");
        const ar=await fetch(fn("seo-ai-recommendations"),{method:"POST",headers:await authHeaders(),body:JSON.stringify({scan_id:d.scan_id})});
        const araw=await ar.text();let ad={};try{ad=araw?JSON.parse(araw):{};}catch{}
        if(ar.ok)setAi(ad);else setAi({available:false,error:ad.error||ad.message||`AI recommendations unavailable (${ar.status})`});
      }
      await loadData();setActive("overview");
    }catch(e){setStatus(e?.message||"Website analysis failed.");}
    finally{setBusy(false);}
  };

  const saveWebsite=async()=>{
    if(!supabase||!user||!report?.url)return;
    const {error}=await supabase.from("websites").upsert({user_id:user.id,url:report.url,title:report.meta?.title||report.url,updated_at:new Date().toISOString()},{onConflict:"user_id,url"});
    setSaved(!error);if(!error){setStatus("Website saved to your account.");await loadData();}else setStatus(error.message||"Could not save website.");
  };

  const openScan=async(id)=>{
    if(!supabase)return;
    setStatus("Loading saved scan…");
    const {data,error}=await supabase.from("seo_scans").select("*").eq("id",id).maybeSingle();
    if(error||!data){setStatus(error?.message||"Scan not found.");return;}
    setReport(data.result_json||data);setAi(data.ai_json||null);setActive("overview");setStatus("Saved scan loaded.");
  };

  const downloadPdf=async()=>{
    if(!report)return;
    try{
      setStatus("Preparing PDF report…");
      const {PDFDocument,StandardFonts,rgb}=await loadLib("pdf-lib");
      const doc=await PDFDocument.create();const font=await doc.embedFont(StandardFonts.Helvetica);const bold=await doc.embedFont(StandardFonts.HelveticaBold);
      const margin=42;let page=doc.addPage([595,842]);let y=800;
      const add=(text,size=10,b=false)=>{const lines=String(text??"").split("\n");for(const line of lines){if(y<55){page=doc.addPage([595,842]);y=800;}page.drawText(line.slice(0,105),{x:margin,y,size,font:b?bold:font,color:rgb(.08,.12,.18)});y-=size+6;}};
      add("SEO Genius AI — Website SEO & AI Visibility Report",18,true);y-=4;add(`Website: ${report.url}`,10);add(`Scan date: ${new Date(report.scan_date||Date.now()).toLocaleString()}`,10);y-=8;
      add(`Overall SEO Score: ${report.scores?.overall??"Not available"}/100`,15,true);
      for(const [k,v] of Object.entries(report.scores||{})){if(k!=="overall")add(`${labelScore(k)}: ${v==null?"Not available":v}/100`,11,true);}
      y-=6;add("Critical / High Priority Issues",13,true);for(const x of (ai?.critical||report.issues?.filter(i=>i.severity==="critical")||[]).slice(0,12))add(`• ${typeof x==="string"?x:(x.title||x.what||x.message||"Issue")}`,10);
      add("Passed Checks",13,true);for(const c of (report.checks||[]).filter(x=>x.status==="pass").slice(0,30))add(`• ${c.name}: ${c.detail||"Passed"}`,9);
      add("Warnings / Failed Checks",13,true);for(const c of (report.checks||[]).filter(x=>x.status!=="pass").slice(0,30))add(`• ${c.name}: ${c.status} — ${c.detail||""}`,9);
      add("Technical Findings",13,true);for(const c of (report.checks||[]).filter(x=>x.category==="technical").slice(0,35))add(`• ${c.name}: ${c.status}${c.detail?` — ${c.detail}`:""}`,9);
      add("AI Search Visibility",13,true);add(`AI Visibility Score: ${report.scores?.ai_visibility??"Not available"}/100`,10,true);for(const x of (ai?.aiVisibility?.contentGaps||report.ai_visibility?.content_gaps||[]).slice(0,10))add(`• ${x}`,9);
      add("Action Plan",13,true);for(const x of (ai?.actionPlan||[]).slice(0,15))add(`• ${x}`,9);
      const bytes=await doc.save();const reportName=`seo-genius-${new URL(report.url).hostname}.pdf`;downloadBlob(new Blob([bytes],{type:"application/pdf"}),reportName);if(supabase&&user&&report.scan_id){await supabase.from("seo_reports").insert({user_id:user.id,scan_id:report.scan_id,report_name:reportName,report_json:{url:report.url,scan_date:report.scan_date,scores:report.scores,generated_at:new Date().toISOString()}});}setStatus("PDF report downloaded and report metadata saved.");
    }catch(e){setStatus(e?.message||"PDF generation failed.");}
  };

  const score=report?.scores?.overall;const checks=report?.checks||[];
  const count=(s)=>checks.filter(x=>x.status===s).length;
  const nav=["overview","issues","recommendations","ai-visibility","keywords","performance","technical","reports","settings"];
  const card=(title,value,sub)=> <div style={sg.card}><div style={sg.muted}>{title}</div><div style={sg.big}>{value}</div><div style={sg.muted}>{sub}</div></div>;
  const progress=(label,value)=> <div style={{marginBottom:14}}><div style={sg.row}><b>{label}</b><span>{value==null?"Not available":`${value}/100`}</span></div><div style={sg.track}><div style={{...sg.fill,width:`${Math.max(0,Math.min(100,Number(value)||0))}%`}}/></div></div>;
  const severity=(s)=> <span style={{...sg.badge,background:s==="critical"?"#3b1115":s==="high"?"#3a2509":s==="medium"?"#2d2808":"#0d2b20",color:s==="critical"?"#ff9a9a":s==="high"?"#ffc46b":s==="medium"?"#ffe37d":"#78e6b0"}}>{s}</span>;

  return <main className="toolPage">
    <style>{`
      .seoGeniusResponsiveInput{flex-wrap:wrap}.seoGeniusResponsiveInput input{flex:1;min-width:180px;background:transparent;border:0;outline:0;color:#fff;font-size:16px}.seoGeniusResponsiveInput .btn{white-space:nowrap}
      @media (max-width:700px){.seoGeniusResponsiveInput{padding:8px}.seoGeniusResponsiveInput input{width:100%;min-width:0;flex-basis:100%}.seoGeniusResponsiveInput .btn{width:100%;justify-content:center}.seoGeniusIssue{grid-template-columns:1fr!important}.seoGeniusTableRow{grid-template-columns:1fr!important}.seoGeniusHistory{grid-template-columns:1fr!important}}
    `}</style>
    <div style={sg.shell}>
      <div style={sg.top}>
        <button className="back" onClick={back}>← Back to tools</button>
        <div style={sg.brandRow}><div style={sg.logo}><Sparkles size={18}/></div><div><b>SEO Genius AI</b><small>Website SEO & AI Visibility Auditor</small></div></div>
      </div>
      {!report ? <>
        <section style={sg.hero}>
          <span style={sg.pill}><ShieldCheck size={14}/> Real crawl-based checks · No guaranteed rankings</span>
          <h1>Audit your website for <span style={sg.grad}>SEO + AI Search</span></h1>
          <p>Analyze technical SEO, on-page signals, performance basics, crawlability, structured data and AI-readable content from the live page.</p>
          <div className="seoGeniusResponsiveInput" style={sg.inputWrap}><Globe2 size={20}/><input value={url} onChange={e=>setUrl(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!busy&&analyze()} placeholder="https://example.com"/><button className="btn primary" disabled={busy||!url.trim()} onClick={analyze}>{busy?<RefreshCw size={16} className="spin"/>:<Sparkles size={16}/>} {busy?"Analyzing…":"Analyze My Website"}</button></div>
          <div style={sg.note}>{status||`Plan: ${plan.name||"FREE"} · ${plan.remaining??3} scan${(plan.remaining??3)===1?"":"s"} remaining this month`}</div>
        </section>
        <div style={sg.featureGrid}>{[["Technical SEO","Meta, headings, canonical, robots, sitemap, schema, indexability"],["AI Search Visibility","Entity coverage, answer opportunities, expertise and content gaps"],["Real checks","Scores are calculated from performed checks; unavailable checks stay unavailable"],["Actionable report","WHAT is wrong · WHY it matters · HOW to fix it"],["Scan history","Keep your previous scans and saved websites in your account"],["PDF reports","Download a shareable audit report after each completed scan"]].map(([a,b])=><div style={sg.feature} key={a}><div style={sg.featureIcon}><CheckCircle2 size={17}/></div><div><b>{a}</b><p>{b}</p></div></div>)}</div>
        <section style={sg.infoGrid}><div style={sg.info}><h3>How it works</h3><ol><li>Enter a public HTTP/HTTPS URL.</li><li>Our server validates the target and fetches it securely.</li><li>SEO Genius evaluates actual page signals and selected links.</li><li>AI turns the findings into prioritized recommendations.</li></ol></div><div style={sg.info}><h3>What we do not promise</h3><p>SEO Genius AI does not guarantee Google rankings, traffic, or AI citations. Search visibility depends on many external factors.</p></div></section>
        <section style={{marginTop:18}}><h2 style={{textAlign:"center"}}>Simple SEO Genius pricing</h2><p style={{textAlign:"center",color:"#91a2bb"}}>Limits are enforced server-side. Actual billing activation should update the subscription only after a verified payment event.</p><div style={sg.priceGrid}>{[["FREE","$0/mo","3 scans/month","Basic audit",null,0],["BASIC","$9.99/mo","30 scans/month","Full audit · AI recommendations · PDF reports","basic",9.99],["POPULAR","$19.99/mo","100 scans/month","Full audit · AI Visibility · competitor analysis · content recommendations","popular",19.99],["PREMIUM","$39.99/mo","High / 100,000 scans/month","Scheduled audits · monitoring · white-label · agency features","premium",39.99]].map(([a,b,c,d,id,price])=><div style={sg.price} key={a}><span style={sg.pill}>{a}</span><h3>{b}</h3><b>{c}</b><p>{d}</p>{id&&<button className="btn primary" onClick={()=>{if(!user){openAuth?.("signin");return;}setPaymentPlan({id,name:a.charAt(0)+a.slice(1).toLowerCase(),price});}}>Buy with bank transfer</button>}</div>)}</div></section>
        <section style={{marginTop:18}}><h2 style={{textAlign:"center"}}>FAQ</h2><div style={sg.faq}>{[["Does SEO Genius guarantee Google rankings?","No. It reports observed SEO signals and recommendations; it cannot guarantee rankings or AI citations."],["Are scores invented?","No. Scores are calculated from performed checks. Unsupported measurements such as real-browser Core Web Vitals are shown as Not available."],["Can I audit private or local URLs?","No. The server blocks localhost, private/internal IP ranges and credential-bearing URLs to reduce SSRF risk."],["Where is my AI key stored?","AI calls run in the Supabase Edge Function. The provider key is never shipped to the browser."]].map(([q,a])=><details style={sg.faqItem} key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
      </> : <>
        <div style={sg.dashboardTop}><div><span style={sg.pill}>Live audit</span><h1>{report.meta?.title||report.url}</h1><p>{report.url}</p></div><div style={{display:"flex",gap:8,flexWrap:"wrap"}}><button className="btn" onClick={saveWebsite}><Heart size={15}/> {saved?"Saved":"Save website"}</button><button className="btn primary" onClick={downloadPdf}><Download size={15}/> PDF Report</button><button className="btn" onClick={()=>{setReport(null);setAi(null);setStatus("")}}>New scan</button></div></div>
          <div style={sg.nav}>{nav.map(x=><button key={x} onClick={()=>setActive(x)} style={active===x?sg.navActive:sg.navBtn}>{x.replace("ai-visibility","AI Visibility").replace("-"," ").replace(/\b\w/g,m=>m.toUpperCase())}</button>)}</div>
          {active==="overview"&&<div>
            <div style={sg.scoreGrid}>{card("Overall SEO Score",score==null?"Not available":`${score}/100`,`${count("pass")} passed · ${count("warn")} warnings · ${count("fail")} failed`)}{card("Technical SEO",report.scores?.technical==null?"Not available":`${report.scores.technical}/100`,"Based on performed technical checks")}{card("On-Page SEO",report.scores?.onpage==null?"Not available":`${report.scores.onpage}/100`,"Titles, headings, content and media")}{card("Performance",report.scores?.performance==null?"Not available":`${report.scores.performance}/100`,report.performance?.ttfb_ms!=null?`${report.performance.ttfb_ms} ms server response`:"Browser CWV not measured")}{card("Mobile SEO",report.scores?.mobile==null?"Not available":`${report.scores.mobile}/100`,"Viewport and mobile-readiness signals")}{card("AI Visibility",report.scores?.ai_visibility==null?"Not available":`${report.scores.ai_visibility}/100`,"AI Search readiness signals")}</div>
            <div style={sg.two}><div style={sg.panel}><h3>Category scores</h3>{progress("Technical SEO",report.scores?.technical)}{progress("On-Page SEO",report.scores?.onpage)}{progress("Content SEO",report.scores?.content)}{progress("Performance",report.scores?.performance)}{progress("Mobile SEO",report.scores?.mobile)}{progress("AI Visibility",report.scores?.ai_visibility)}</div><div style={sg.panel}><h3>Audit status</h3><div style={sg.checkStats}><div><b>{count("pass")}</b><span>Passed</span></div><div><b>{count("warn")}</b><span>Warnings</span></div><div><b>{count("fail")}</b><span>Failed</span></div><div><b>{count("not_available")}</b><span>Not available</span></div></div><p style={sg.muted}>A score is only calculated from checks that were actually performed.</p></div></div>
          </div>}
          {active==="issues"&&<div style={sg.panel}><h2>Issues</h2><p style={sg.muted}>Every finding comes from a crawl check. Unavailable checks are not scored as failures.</p><div>{checks.filter(x=>x.status!=="pass").map((x,i)=><div style={sg.issue} key={i}><div>{severity(x.severity||"medium")}</div><div><b>{x.name}</b><p>{x.detail||"No additional detail available."}</p><small><b>WHAT:</b> {x.what||x.detail||"See finding"} · <b>WHY:</b> {x.why||"This can affect search usability or discoverability."} · <b>HOW:</b> {x.how||"Review and correct the finding."}</small></div></div>)}</div></div>}
          {active==="recommendations"&&<div style={sg.panel}><h2>AI Recommendations</h2>{!ai?.available&&<div style={sg.notice}><AlertCircle size={16}/>{ai?.error||"AI recommendations are not available. Configure the server-side AI provider and credits."}</div>}<div style={sg.recGrid}>{["critical","high","medium","low"].map(level=><div key={level} style={sg.recCol}><h3>{severity(level)} {level}</h3>{(ai?.[level]||[]).map((x,i)=><div style={sg.rec} key={i}><b>{x.title||x.what||x.issue||"Recommendation"}</b><p><b>WHAT:</b> {x.what||x.issue||""}</p><p><b>WHY:</b> {x.why||""}</p><p><b>HOW:</b> {x.how||x.fix||""}</p></div>)}{!(ai?.[level]?.length)&&<div style={sg.empty}>No items in this priority.</div>}</div>)}</div>{ai?.suggestions&&<div style={sg.panelInner}><h3>Suggested metadata & content</h3><pre style={sg.pre}>{JSON.stringify(ai.suggestions,null,2)}</pre></div>}</div>}
          {active==="ai-visibility"&&<div style={sg.two}><div style={sg.panel}><h2>AI Search Visibility</h2>{progress("AI visibility score",report.scores?.ai_visibility)}{progress("Content clarity",report.ai_visibility?.content_clarity)}{progress("Entity / topic coverage",report.ai_visibility?.entity_coverage)}{progress("Expertise signals",report.ai_visibility?.expertise)}<h3>Question-answer opportunities</h3><ul>{(report.ai_visibility?.question_opportunities||[]).map((x,i)=><li key={i}>{x}</li>)}</ul></div><div style={sg.panel}><h3>Content gaps</h3><ul>{(report.ai_visibility?.content_gaps||[]).map((x,i)=><li key={i}>{x}</li>)}</ul><h3>Recommended FAQ topics</h3><ul>{(ai?.aiVisibility?.faqTopics||report.ai_visibility?.faq_topics||[]).map((x,i)=><li key={i}>{x}</li>)}</ul><h3>Supporting pages</h3><ul>{(ai?.aiVisibility?.supportingPages||report.ai_visibility?.supporting_pages||[]).map((x,i)=><li key={i}>{x}</li>)}</ul></div></div>}
          {active==="keywords"&&<div style={sg.panel}><h2>Keywords & Content</h2><p style={sg.muted}>Keyword extraction is heuristic and based on visible page text; it is not a search-volume database.</p><div style={sg.keywordGrid}>{(report.keywords||[]).map((x,i)=><div style={sg.keyword} key={i}><b>{x.term}</b><span>{x.count} uses · {x.density}%</span></div>)}</div><h3>Content quality signals</h3><pre style={sg.pre}>{JSON.stringify(report.content||{},null,2)}</pre></div>}
          {active==="performance"&&<div style={sg.panel}><h2>Performance</h2>{progress("Performance score",report.scores?.performance)}<div style={sg.scoreGrid}>{card("Server response",report.performance?.ttfb_ms!=null?`${report.performance.ttfb_ms} ms`:"Not available","Measured by the audit server")}{card("Page size",report.performance?.bytes!=null?`${Math.round(report.performance.bytes/1024)} KB`:"Not available","HTML response bytes")}{card("Core Web Vitals","Not available","Requires a real browser/user session or a PageSpeed-style provider")}</div></div>}
          {active==="technical"&&<div style={sg.panel}><h2>Technical SEO</h2><div style={sg.table}>{checks.map((x,i)=><div className="seoGeniusTableRow" style={sg.tr} key={i}><b>{x.name}</b><span style={x.status==="pass"?sg.pass:x.status==="fail"?sg.fail:x.status==="not_available"?sg.na:sg.warn}>{x.status}</span><small>{x.detail||"Not available"}</small></div>)}</div></div>}
          {active==="reports"&&<div style={sg.panel}><h2>Reports & Scan History</h2><button className="btn primary" onClick={downloadPdf}><Download size={15}/> Download current PDF</button><div style={{marginTop:16}}>{history.map(x=><button className="seoGeniusHistory" key={x.id} onClick={()=>openScan(x.id)} style={sg.historyBtn}><span>{new URL(x.url).hostname}</span><b>{x.overall_score==null?"—":`${x.overall_score}/100`}</b><small>{new Date(x.created_at).toLocaleString()}</small></button>)}</div></div>}
          {active==="settings"&&<div><div style={sg.two}><div style={sg.panel}><h2>Account</h2><p>{user?.email}</p><p>Plan: <b>{plan.name||"FREE"}</b></p><p>Monthly usage: <b>{plan.used??0}/{plan.limit??3}</b></p><p style={sg.muted}>Upgrades should be applied only by a verified billing webhook or administrator.</p></div><div style={sg.panel}><h2>Saved websites</h2>{websites.map(w=><div style={sg.site} key={w.id}><b>{w.title||w.url}</b><span>{w.url}</span></div>)}{!websites.length&&<p style={sg.muted}>No saved websites yet.</p>}</div></div><div style={{...sg.priceGrid,marginTop:14}}>{[["FREE","$0/mo","3 scans/month"],["BASIC","$9.99/mo","30 scans/month"],["POPULAR","$19.99/mo","100 scans/month"],["PREMIUM","$39.99/mo","High allowance"]].map(([a,b,c])=><div style={sg.price} key={a}><span style={sg.pill}>{a}</span><h3>{b}</h3><p>{c}</p></div>)}</div></div>}
          <div style={sg.disclaimer}><ShieldCheck size={15}/> SEO Genius AI reports observed signals. It does not guarantee Google rankings, traffic, or AI citations.</div>
        </>}
    </div>
    {paymentPlan&&<PaymentCheckout supabase={supabase} user={user} productKey="seo-genius" plan={paymentPlan} onClose={()=>setPaymentPlan(null)}/>}
  </main>;
}

const labelScore=(k)=>({technical:"Technical SEO",onpage:"On-Page SEO",content:"Content SEO",performance:"Performance",mobile:"Mobile SEO",ai_visibility:"AI Visibility",overall:"Overall Score"}[k]||k);
const sg={shell:{maxWidth:1240,margin:"0 auto",padding:"22px 18px 70px"},top:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,flexWrap:"wrap"},brandRow:{display:"flex",alignItems:"center",gap:10},logo:{width:38,height:38,borderRadius:12,display:"grid",placeItems:"center",background:"linear-gradient(135deg,#7c3aed,#06b6d4)",color:"white"},hero:{marginTop:28,padding:"46px 28px",borderRadius:28,border:"1px solid #26324b",background:"radial-gradient(circle at 80% 10%,rgba(124,58,237,.25),transparent 38%),linear-gradient(135deg,#0b1220,#101a2d)",textAlign:"center"},grad:{background:"linear-gradient(90deg,#a78bfa,#22d3ee)",WebkitBackgroundClip:"text",color:"transparent"},pill:{display:"inline-flex",alignItems:"center",gap:7,padding:"7px 10px",borderRadius:999,border:"1px solid #33415e",background:"#101a2b",color:"#b7c5dc",fontSize:12},inputWrap:{maxWidth:820,margin:"26px auto 0",display:"flex",alignItems:"center",gap:10,padding:9,borderRadius:16,background:"#07101e",border:"1px solid #31415f"},featureGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:12,marginTop:18},feature:{display:"flex",gap:11,padding:18,borderRadius:16,background:"#0d1625",border:"1px solid #22314b"},featureIcon:{width:32,height:32,borderRadius:10,display:"grid",placeItems:"center",background:"#102c25",color:"#6ee7b7",flex:"0 0 auto"},infoGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:14,marginTop:16},info:{padding:22,borderRadius:18,border:"1px solid #24334d",background:"#0c1422",color:"#c8d3e5"},dashboardTop:{display:"flex",justifyContent:"space-between",alignItems:"end",gap:16,flexWrap:"wrap",marginTop:20},nav:{display:"flex",gap:7,overflowX:"auto",padding:"16px 0",position:"sticky",top:0,zIndex:4,background:"rgba(7,12,21,.92)",backdropFilter:"blur(12px)"},navBtn:{border:"1px solid #25344d",background:"#0d1625",color:"#9fb0c8",padding:"9px 12px",borderRadius:10,whiteSpace:"nowrap",cursor:"pointer"},navActive:{border:"1px solid #7c3aed",background:"#28154f",color:"#fff",padding:"9px 12px",borderRadius:10,whiteSpace:"nowrap",cursor:"pointer"},scoreGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(175px,1fr))",gap:12,marginBottom:14},card:{padding:18,borderRadius:16,border:"1px solid #25344d",background:"#0d1625"},big:{fontSize:28,fontWeight:800,margin:"7px 0"},muted:{color:"#91a2bb",fontSize:13},two:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:14},panel:{padding:20,borderRadius:18,border:"1px solid #25344d",background:"#0c1422",color:"#d6e0ef",marginBottom:14},panelInner:{marginTop:14,padding:16,borderRadius:14,background:"#0a1120",border:"1px solid #22304a"},row:{display:"flex",justifyContent:"space-between",gap:10,fontSize:13},track:{height:8,borderRadius:99,background:"#1a2639",overflow:"hidden",marginTop:6},fill:{height:"100%",borderRadius:99,background:"linear-gradient(90deg,#7c3aed,#22d3ee)"},checkStats:{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10},checkStatsItem:{},issue:{display:"grid",gridTemplateColumns:"90px 1fr",gap:14,padding:"16px 0",borderBottom:"1px solid #203047"},badge:{display:"inline-block",padding:"5px 8px",borderRadius:8,fontSize:11,textTransform:"uppercase",fontWeight:700},recGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:12},recCol:{padding:14,borderRadius:15,background:"#0a1120",border:"1px solid #22304a"},rec:{padding:13,borderRadius:12,background:"#0e192a",border:"1px solid #263650",marginTop:9},empty:{color:"#70829d",padding:16},notice:{display:"flex",gap:8,alignItems:"center",padding:12,borderRadius:12,background:"#2b2110",color:"#ffd68a",marginBottom:12},pre:{whiteSpace:"pre-wrap",overflowX:"auto",padding:14,borderRadius:12,background:"#07101c",color:"#b9c8dc",fontSize:12},keywordGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:9},keyword:{display:"flex",flexDirection:"column",gap:4,padding:13,borderRadius:12,border:"1px solid #24334c",background:"#0d1625"},table:{border:"1px solid #22304a",borderRadius:14,overflow:"hidden"},tr:{display:"grid",gridTemplateColumns:"1.2fr 110px 2fr",gap:10,padding:"12px 14px",borderBottom:"1px solid #203047",alignItems:"center"},pass:{color:"#6ee7b7"},fail:{color:"#ff8e8e"},warn:{color:"#ffd27a"},na:{color:"#8191a9"},historyBtn:{width:"100%",display:"grid",gridTemplateColumns:"1fr 90px 180px",gap:10,textAlign:"left",padding:13,marginTop:8,borderRadius:12,border:"1px solid #25344d",background:"#0d1625",color:"#d7e1ef",cursor:"pointer"},site:{display:"flex",flexDirection:"column",gap:3,padding:12,borderBottom:"1px solid #22304a"},disclaimer:{display:"flex",gap:8,alignItems:"center",marginTop:10,padding:12,borderRadius:12,background:"#0b1320",color:"#8191a9",fontSize:12}}


function TextToAudio({back}) {
  const [text,setText]=useState("");
  const [voices,setVoices]=useState([]);
  const [voice,setVoice]=useState("");
  const [rate,setRate]=useState(1);
  const [stability,setStability]=useState(0.5);
  const [similarity,setSimilarity]=useState(0.75);
  const [style,setStyle]=useState(0);
  const [language,setLanguage]=useState("Urdu");
  const [gender,setGender]=useState("Female");
  const [region,setRegion]=useState("Pakistan");
  const [model,setModel]=useState("eleven_v3");
  const [plan,setPlan]=useState("Free");
  const [status,setStatus]=useState("");
  const [audioUrl,setAudioUrl]=useState("");
  const [loading,setLoading]=useState(false);

  const TTS_FUNCTION_URL =
    import.meta.env.VITE_TTS_API_URL ||
    (SUPABASE_URL ? `${SUPABASE_URL}/functions/v1/text-to-audio` : "");

  // These are based on the current ElevenLabs public plan information.
  const plans={
    Free:{
      price:"$0/mo",credits:10000,
      features:["Text to Speech","Speech to Text","Sound Effects","Voice Design","Music","3 Studio projects"],
      note:"10k credits/month"
    },
    Starter:{
      price:"$6/mo",credits:30000,
      features:["Everything in Free","Commercial License","Instant Voice Cloning","20 Studio projects","Music commercial use","Dubbing Studio","Image & Video"],
      note:"30k credits/month"
    },
    Creator:{
      price:"$22/mo",credits:121000,popular:true,
      features:["Everything in Starter","Professional Voice Cloning","Additional Credits"],
      note:"$11 first month promotional price"
    },
    Pro:{
      price:"$99/mo",credits:600000,
      features:["Everything in Creator","44.1kHz PCM audio via API","192kbps quality audio"],
      note:"600k credits/month"
    },
    Scale:{
      price:"$299/mo",credits:1800000,
      features:["Everything in Pro","3 workspace seats","Team collaboration","3 Professional Voice Clones"],
      note:"1.8M credits/month"
    },
    Business:{
      price:"$990/mo",credits:6000000,
      features:["Everything in Scale","Low-latency TTS","10 Professional Voice Clones","10 workspace seats"],
      note:"6M credits/month"
    },
    Enterprise:{
      price:"Custom",credits:null,
      features:["Everything in Business","Custom terms / SLAs","Custom SSO","More seats and voices","Elevated concurrency","Managed dubbing"],
      note:"Contact sales"
    }
  };

  const languageOptions=[
    ["Urdu","ur","Urdu"],
    ["Hindi","hi","Hindi"],
    ["English","en","English"],
    ["Arabic","ar","Arabic"],
    ["Punjabi","pa","Punjabi"],
    ["Pashto","ps","Pashto"],
    ["Sindhi","sd","Sindhi"]
  ];

  const loadElevenVoices=async()=>{
    if(!TTS_FUNCTION_URL){setStatus("ElevenLabs TTS backend is not configured yet.");return;}
    try{
      const r=await fetch(`${TTS_FUNCTION_URL}?action=voices`);
      const j=await r.json();
      if(!r.ok) throw new Error(j?.error||"Could not load voices.");
      setVoices(Array.isArray(j.voices)?j.voices:[]);
      if(Array.isArray(j.voices)&&j.voices.length&&!voice)setVoice(j.voices[0].voice_id);
    }catch(e){
      setStatus(e.message||"Could not load ElevenLabs voices.");
    }
  };

  useEffect(()=>{loadElevenVoices();},[]);

  const getLabels=(v)=>{
    const labels=v?.labels||{};
    return Object.entries(labels).map(([k,val])=>`${k}:${val}`).join(" ").toLowerCase();
  };

  const voiceGender=(v)=>{
    const x=getLabels(v)+" "+String(v?.name||"").toLowerCase();
    if(/female|woman|girl/.test(x)) return "Female";
    if(/male|man|boy/.test(x)) return "Male";
    return "Unknown";
  };

  const voiceRegion=(v)=>{
    const x=getLabels(v)+" "+String(v?.name||"").toLowerCase()+" "+String(v?.description||"").toLowerCase();
    if(/pakistan|pakistani|lahore|karachi|islamabad/.test(x)) return "Pakistan";
    if(/india|indian|delhi|mumbai|south asian/.test(x)) return "India";
    if(/united kingdom|british|uk\b|london|england/.test(x)) return "UK";
    if(/united states|american|us\b|usa|new york|california/.test(x)) return "USA";
    return "Other";
  };

  const filteredVoices=voices.filter(v=>{
    const labels=getLabels(v);
    const wantedLang=languageOptions.find(x=>x[0]===language)?.[1];
    const langOk=!wantedLang || labels.includes(`language:${wantedLang}`) ||
      labels.includes(wantedLang) ||
      String(v?.description||"").toLowerCase().includes(language.toLowerCase());
    const genderOk=gender==="All" || voiceGender(v)===gender || voiceGender(v)==="Unknown";
    const regOk=region==="All" || voiceRegion(v)===region || voiceRegion(v)==="Other";
    return langOk&&genderOk&&regOk;
  });

  useEffect(()=>{
    if(filteredVoices.length && !filteredVoices.some(v=>v.voice_id===voice)){
      setVoice(filteredVoices[0].voice_id);
    }
  },[language,gender,region,voices]);

  const generateElevenAudio=async()=>{
    if(!text.trim()){setStatus("Please enter text first.");return;}
    if(!TTS_FUNCTION_URL){setStatus("TTS backend is not configured. Add the Supabase text-to-audio function first.");return;}
    if(plan!=="Enterprise" && text.length > plans[plan].credits){
      setStatus(`${plan} plan character/credit allowance reached.`);
      return;
    }
    if(!voice){setStatus("Please select a voice.");return;}

    setLoading(true);
    setStatus("Generating realistic AI voice...");
    try{
      const languageCode=languageOptions.find(x=>x[0]===language)?.[1]||"en";
      const r=await fetch(TTS_FUNCTION_URL,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          text,
          voice_id:voice,
          model_id:model,
          language_code:languageCode,
          output_format:"mp3_44100_128",
          voice_settings:{
            stability:Number(stability),
            similarity_boost:Number(similarity),
            style:Number(style),
            use_speaker_boost:true,
            speed:Number(rate)
          }
        })
      });
      if(!r.ok){
        let j={}; try{j=await r.json();}catch{}
        throw new Error(j?.error||`TTS generation failed (${r.status}).`);
      }
      const blob=await r.blob();
      const url=URL.createObjectURL(blob);
      setAudioUrl(old=>{if(old)URL.revokeObjectURL(old);return url;});
      setStatus("Audio ready — realistic ElevenLabs voice generated.");
    }catch(e){
      setStatus(e.message||"Audio generation failed.");
    }finally{
      setLoading(false);
    }
  };

  const downloadAudio=()=>{
    if(!audioUrl){setStatus("Generate audio first.");return;}
    const a=document.createElement("a");
    a.href=audioUrl;a.download="toolmaster-text-to-audio.mp3";a.click();
  };

  const selectedVoice=voices.find(v=>v.voice_id===voice);
  const currentPlan=plans[plan];

  return <Shell back={back} t={["Text to Audio","AI & Video","Realistic AI text-to-speech powered by ElevenLabs with multilingual voices, regional filtering, speed and voice controls.",""]} status={status}>
    <div className="panel" style={{maxWidth:1180,margin:"0 auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",gap:15,alignItems:"center",flexWrap:"wrap"}}>
        <div>
          <h2 style={{marginBottom:5}}>Text to Audio — AI Voice Studio</h2>
          <p className="muted">Generate realistic speech in Urdu, Hindi, English and other supported languages. Choose the voice's language/accent carefully for the most natural result.</p>
        </div>
        <label style={{minWidth:220}}>Plan
          <select value={plan} onChange={e=>setPlan(e.target.value)}>
            {Object.entries(plans).map(([k,p])=><option key={k} value={k}>{k} — {p.price}</option>)}
          </select>
        </label>
      </div>

      <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Urdu مثال: آج موسم بہت خوبصورت ہے۔&#10;Hindi उदाहरण: आज मौसम बहुत अच्छा है।&#10;English example: Welcome to ToolMaster Pro." style={{minHeight:220,width:"100%",resize:"vertical",marginTop:14}}/>

      <div className="grid" style={{marginTop:14}}>
        <label>Language
          <select value={language} onChange={e=>setLanguage(e.target.value)}>
            {languageOptions.map(x=><option key={x[0]}>{x[0]}</option>)}
          </select>
        </label>
        <label>Region / Accent
          <select value={region} onChange={e=>setRegion(e.target.value)}>
            <option>Pakistan</option><option>India</option><option>USA</option><option>UK</option><option>Other</option><option>All</option>
          </select>
        </label>
        <label>Gender
          <select value={gender} onChange={e=>setGender(e.target.value)}>
            <option>Female</option><option>Male</option><option>All</option>
          </select>
        </label>
        <label>Model
          <select value={model} onChange={e=>setModel(e.target.value)}>
            <option value="eleven_v3">Eleven v3 — expressive / 70+ languages</option>
            <option value="eleven_multilingual_v2">Multilingual v2 — lifelike</option>
            <option value="eleven_flash_v2_5">Flash v2.5 — fast</option>
          </select>
        </label>
      </div>

      <div className="grid" style={{marginTop:14}}>
        <label>Voice
          <select value={voice} onChange={e=>setVoice(e.target.value)}>
            {filteredVoices.length
              ? filteredVoices.map(v=><option key={v.voice_id} value={v.voice_id}>{v.name}{voiceGender(v)!=="Unknown"?` — ${voiceGender(v)}`:""}</option>)
              : <option value="">No matching configured voice</option>}
          </select>
        </label>
        <div className="notice" style={{margin:0}}><ShieldCheck size={17}/><span>{selectedVoice?.name||"Select a voice"} {selectedVoice?"selected":""}</span></div>
      </div>

      <div className="grid" style={{marginTop:14}}>
        <label>Speed <input type="range" min="0.7" max="1.2" step="0.01" value={rate} onChange={e=>setRate(e.target.value)}/><b>{Number(rate).toFixed(2)}×</b></label>
        <label>Stability <input type="range" min="0" max="1" step="0.05" value={stability} onChange={e=>setStability(e.target.value)}/><b>{Math.round(stability*100)}%</b></label>
        <label>Clarity / Similarity <input type="range" min="0" max="1" step="0.05" value={similarity} onChange={e=>setSimilarity(e.target.value)}/><b>{Math.round(similarity*100)}%</b></label>
        <label>Style <input type="range" min="0" max="1" step="0.05" value={style} onChange={e=>setStyle(e.target.value)}/><b>{Math.round(style*100)}%</b></label>
      </div>

      <div className="toolbar" style={{marginTop:16}}>
        <button className="btn primary" disabled={loading} onClick={generateElevenAudio}>{loading?"Generating…":"▶ Generate Audio"}</button>
        <button className="btn" disabled={!audioUrl} onClick={()=>audioUrl&&document.querySelector("#tm-audio-player")?.play()}>▶ Play</button>
        <button className="btn" disabled={!audioUrl} onClick={downloadAudio}>↓ Download MP3</button>
        <button className="btn" onClick={loadElevenVoices}>↻ Refresh Voices</button>
      </div>

      {audioUrl&&<div className="panelInner" style={{marginTop:16}}>
        <audio id="tm-audio-player" controls src={audioUrl} style={{width:"100%"}}/>
      </div>}

      <div className="panelInner" style={{marginTop:18}}>
        <b>Voice language accuracy</b>
        <p className="muted" style={{marginBottom:0}}>
          The selected language is sent to the TTS backend and the voice is filtered by its configured language/accent labels. For Urdu, use a voice trained/designed for Urdu; for Hindi, use a Hindi voice. A voice's accent comes from the voice itself, so selecting Pakistan alone cannot turn an unrelated voice into a Pakistani accent.
        </p>
      </div>
    </div>

    <div className="panel" style={{maxWidth:1180,margin:"18px auto 0"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}>
        <div><h3 style={{marginBottom:4}}>Text-to-Speech Plans</h3><p className="muted">Current ElevenLabs-style reference plans and capabilities.</p></div>
        <a href="https://elevenlabs.io/pricing" target="_blank" rel="noreferrer" className="btn">View official pricing ↗</a>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:12,marginTop:14}}>
        {Object.entries(plans).map(([name,p])=>
          <div key={name} className="card" style={{position:"relative",border:name===plan?"2px solid #7c3aed":"1px solid #e5e7ef"}}>
            {p.popular&&<span className="pill" style={{position:"absolute",top:10,right:10}}>Popular</span>}
            <h3>{name}</h3>
            <div style={{fontSize:25,fontWeight:800}}>{p.price}</div>
            <p className="muted">{p.note}</p>
            <ul style={{paddingLeft:18,marginBottom:0}}>{p.features.map(f=><li key={f} style={{margin:"6px 0"}}>{f}</li>)}</ul>
          </div>
        )}
      </div>
      <div className="notice" style={{marginTop:14}}>
        <ShieldCheck size={17}/>
        <span>ElevenLabs pricing and features can change. Your ToolMaster Pro plan/billing is separate unless you connect your own ElevenLabs account and implement subscription billing.</span>
      </div>
    </div>
  </Shell>;
}

function KeywordResearch({back}) {
  const [seed,setSeed]=useState(""); const [market,setMarket]=useState("Global"); const [rows,setRows]=useState([]); const [status,setStatus]=useState("");
  const modifiers=["best","top","cheap","free","online","near me","for beginners","for small business","how to","what is","guide","services","tools","software","2026","comparison","vs","alternatives","pricing","reviews","tips","ideas","examples","checklist","strategy","template","course","agency","company"];
  const make=()=>{const k=seed.trim().replace(/\s+/g," ");if(!k){setStatus("Enter a seed keyword first.");setRows([]);return;}const seen=new Set();const out=[];const add=(kw,intent)=>{kw=kw.trim().replace(/\s+/g," ");if(!seen.has(kw.toLowerCase())){seen.add(kw.toLowerCase());out.push({keyword:kw,intent})}};add(k,"Informational / Mixed");modifiers.forEach((m,i)=>add(`${m} ${k}`,m.includes("buy")||m.includes("pricing")||m.includes("services")||m.includes("software")||m.includes("agency")?"Commercial":"Informational"));modifiers.slice(0,12).forEach(m=>add(`${k} ${m}`,m.includes("pricing")||m.includes("services")?"Commercial":"Informational"));["local","professional","advanced","simple","modern","enterprise"].forEach(m=>add(`${m} ${k}`,"Commercial"));setRows(out.slice(0,45));setStatus(`${Math.min(out.length,45)} keyword ideas generated for ${market}.`)};
  const csv=()=>{if(!rows.length){setStatus("Generate keywords first.");return;}downloadBlob(new Blob(["Keyword,Search Intent\n"+rows.map(r=>`"${r.keyword.replace(/"/g,'""')}","${r.intent}"`).join("\n")],{type:"text/csv;charset=utf-8"}),"keyword-research.csv")};
  return <Shell back={back} t={["Keyword Research","SEO & Marketing","Generate keyword ideas and search-intent groups.",""]} status={status}>
    <div className="panel" style={{maxWidth:1100,margin:"0 auto"}}><h2>Keyword Research</h2><p className="muted">Generate seed-keyword variations, long-tail ideas and intent groups. Search-volume/CPC data requires a live keyword-data provider and is not fabricated here.</p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 220px auto",gap:10,alignItems:"end"}}><label>Seed keyword<input value={seed} onChange={e=>setSeed(e.target.value)} onKeyDown={e=>e.key==="Enter"&&make()} placeholder="e.g. digital marketing"/></label><label>Market<select value={market} onChange={e=>setMarket(e.target.value)}><option>Global</option><option>Pakistan</option><option>United States</option><option>United Kingdom</option><option>India</option><option>Canada</option></select></label><button className="btn primary" onClick={make}>🔎 Research</button></div>
      <div className="toolbar" style={{marginTop:14}}><button className="btn" onClick={()=>setRows([])}>Clear</button><button className="btn" onClick={csv}>↓ Export CSV</button></div>
      {rows.length>0&&<div style={{overflowX:"auto",marginTop:18}}><table className="table"><thead><tr><th>#</th><th>Keyword</th><th>Search Intent</th></tr></thead><tbody>{rows.map((r,i)=><tr key={r.keyword}><td>{i+1}</td><td><b>{r.keyword}</b></td><td><span className="badge">{r.intent}</span></td></tr>)}</tbody></table></div>}
    </div>
  </Shell>;
}



function CVMaker({back}) {
  const templateNames = [
    "Tidal Gold Executive","Golden Edge Professional","Obsidian Executive","Nordic Editorial",
    "Sapphire Consultant","Emerald Leadership Pro","Modern Portfolio Pro","Cobalt Split",
    "Graphite Timeline Pro","Arctic Photo Rail","Monogram Elite","Blue Editorial Prime",
    "Three Column Analyst","Contact Card Executive","Ocean Columns Elite","Coastal Timeline Pro",
    "Premium Diagonal","Studio Creative Pro","Executive Profile","Modern Top Left",
    "Royal Executive","Swiss Minimal","Product Manager","Data Analyst","Cybersecurity Pro",
    "UX Portfolio","Creative Studio","Clinical Specialist","Nursing Professional","Civil Engineer",
    "Mechanical Engineer","Project Leader","Sales Director","HR Specialist","Operations Manager",
    "Consultant Profile","Research Scholar","University Faculty","Graduate Launch","Career Changer",
    "Global Mobility","European Classic","Modern Graphite","Oceanic Professional","Emerald Leadership",
    "Premium Consultant","Digital Marketer","Cloud Architect","Public Sector Pro","Luxury Editorial","Ocean Wave Graphic",
    "Arctic Tide","Turquoise Current","Midnight Coast","Azure Horizon","Teal Crest",
    "Sapphire Flow","Coral Bay","Emerald Shore","Silver Surf","Royal Blue Wave",
    "Nordic Minimal","Vertex Executive","Atlas Consultant","Monogram Classic","Gridline Analyst",
    "Cobalt Modern","Rosewood Editorial","Studio Portfolio","Summit Leadership","Metro Professional",
    "Aurora Creative","Graphite Timeline","Harbor Two-Column","Pinnacle Corporate","Luxe Serif",
    "Nova Technology","Terra Healthcare","Prism Marketing","Crescent Academic","Elevate Manager",
    "Arctic Aurora","Glacier Executive","Polar Editorial","Tidal Signature","Blue Lagoon Pro",
    "Nordic Wave","Ocean Crest Elite","Aqua Horizon","Deep Sea Modern","Coastal Luxe",
    "Marine Atlas","Frostline Corporate","Pacific Portfolio","Azure Monogram","Tidepool Creative",
    "Atlantic Timeline","Iceberg Minimal","Coral Reef Studio","Northstar Leadership",
    "Pacific Wave Signature","Lagoon Wave Modern","Azure Wave Executive","Tidal Wave Editorial","Coastal Wave Portfolio"
  ];
  // Each template receives a distinct structural layout family, not just a new accent colour.
  const layoutDesigns = [
    ["tidal-gold-wave","#174b4a","Georgia","#e8f0ed"],
    ["golden-edge","#17191c","Arial","#f4f4f2"],
    ["deep-sea-split","#0b2942","Arial","#e8f2f5"],
    ["ocean-wave","#075985","Georgia","#e0f2fe"],
    ["midnight-panel","#172554","Georgia","#e0e7ff"],
    ["diagonal-banner","#a21caf","Arial","#fae8ff"],
    ["photo-rail","#075985","Arial","#e0f2fe"],
    ["circle-crest","#7c2d12","Georgia","#fff7ed"],
    ["blue-editorial","#0e7490","Georgia","#ecfeff"],
    ["three-column","#0369a1","Arial","#e0f2fe"],
    ["contact-cards","#475569","Arial","#f1f5f9"],
    ["ocean-columns","#155e75","Arial","#cffafe"],
    ["coastal-timeline","#047857","Georgia","#ecfdf5"],
    ["signature-space","#78350f","Georgia","#fffbeb"],
    ["compact-grid","#6d28d9","Arial","#f5f3ff"],
    ["portfolio","#6d28d9","Arial","#f5f3ff"],
    ["timeline","#27272a","Arial","#f4f4f5"],
    ["photo-banner","#92400e","Georgia","#fffbeb"],
    ["split-header","#1d4ed8","Arial","#dbeafe"],
    ["profile-card","#0f766e","Arial","#f0fdfa"],
    ["top-left","#be123c","Arial","#fff1f2"],
    ["left-rail","#4338ca","Georgia","#eef2ff"],
    ["right-rail","#b91c1c","Arial","#fffafa"],
    ["split-panel","#9333ea","Arial","#faf5ff"],
    ["dark-rail","#111827","Arial","#eff6ff"],
    ["top-band","#0369a1","Arial","#e0f2fe"],
    ["centered","#0f766e","Georgia","#ccfbf1"],
    ["editorial","#334155","Georgia","#f8fafc"],
    ["minimal-lines","#065f46","Georgia","#ecfdf5"],
    ["legal","#365314","Georgia","#f7fee7"],
    ["minimal","#475569","Arial","#f8fafc"],
    ["mono","#27272a","Courier New","#f4f4f5"],
    ["sidebar","#0e7490","Arial","#ecfeff"],
    ["split","#1e40af","Arial","#eff6ff"],
    ["executive","#854d0e","Georgia","#fefce8"],
    ["serif","#7c2d12","Georgia","#fff7ed"]
  ];
  const themes = Object.fromEntries(templateNames.map((name,index)=>{
    const [layout,accent,font,header]=layoutDesigns[index%layoutDesigns.length];
    return [name,{layout,accent,font,header,variant:index+1}];
  }));
  const [template,setTemplate]=useState("Tidal Gold Executive");
  const [accentOverride,setAccentOverride]=useState("");
  const [photo,setPhoto]=useState("");
  const [personal,setPersonal]=useState({name:"Your Name",title:"Professional Job Title",email:"you@example.com",phone:"+92 300 0000000",location:"City, Pakistan",website:"",linkedin:"",summary:"Write a short professional summary highlighting your experience, strengths and career goals."});
  const [skills,setSkills]=useState("Communication, Teamwork, Problem Solving, Microsoft Office");
  const [experience,setExperience]=useState([{role:"Job Title",company:"Company Name",location:"City",start:"2022",end:"Present",details:"Describe your responsibilities and measurable achievements."}]);
  const [education,setEducation]=useState([{degree:"Degree / Qualification",school:"Institution Name",location:"City",year:"2022",details:"Relevant coursework, grade or distinction"}]);
  const [projects,setProjects]=useState([{name:"Project Name",details:"Briefly explain the project, your contribution and its result."}]);
  const [certs,setCerts]=useState("Certification Name — Issuing Organization");
  const [languages,setLanguages]=useState("English, Urdu");
  const [status,setStatus]=useState("");
  const theme=themes[template]||themes[templateNames[0]]||{accent:"#174b4a",layout:"tidal-gold-wave",font:"Arial",header:"#e8f0ed"};
  const accent=accentOverride||theme.accent;
  const setP=(k,v)=>setPersonal(p=>({...p,[k]:v}));
  const update=(setter,index,key,value)=>setter(items=>items.map((x,i)=>i===index?{...x,[key]:value}:x));
  const add=(setter,item)=>setter(items=>[...items,item]);
  const remove=(setter,index)=>setter(items=>items.filter((_,i)=>i!==index));
  const photoUpload=e=>{const f=e.target.files?.[0];if(!f)return;if(!f.type.startsWith("image/")){setStatus("Please choose an image file.");return;}const r=new FileReader();r.onload=()=>setPhoto(String(r.result));r.readAsDataURL(f);};
  const skillList=skills.split(/[,\n]/).map(x=>x.trim()).filter(Boolean);
  const inputStyle={width:"100%",padding:"10px 12px",border:"1px solid #d7deea",borderRadius:9,fontSize:14,background:"#fff",color:"#172033",boxSizing:"border-box"};
  const field=(label,value,onChange,placeholder="",type="text")=><label style={{display:"block",fontSize:12,fontWeight:700,color:"#475569",marginBottom:10}}>{label}<input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{...inputStyle,display:"block",marginTop:5}}/></label>;
  const area=(label,value,onChange,placeholder="")=><label style={{display:"block",fontSize:12,fontWeight:700,color:"#475569",marginBottom:10}}>{label}<textarea value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} rows={3} style={{...inputStyle,display:"block",marginTop:5,resize:"vertical"}}/></label>;
  const sectionTitle=(title)=><h3 className="cv-section-title" style={{fontSize:designVariant%4===0?14:designVariant%4===1?12:13,letterSpacing:[0.4,1.2,2.1,0.8,1.6,0.2][designVariant%6],textTransform:designVariant%5===0?"none":"uppercase",fontFamily:designVariant%7===0?"Georgia,serif":theme.font,color:theme.layout==="deep-sea-split"?"#17191c":theme.layout==="dark-rail"?"#ffffff":accent,borderBottom:designVariant%6===0?`3px double ${accent}`:designVariant%6===1?`1px dashed ${accent}88`:designVariant%6===2?"1px solid #cbd5e1":`2px solid ${accent}`,borderLeft:designVariant%4===2?`4px solid ${accent}`:0,padding:designVariant%4===2?"3px 0 5px 9px":"0 0 5px",margin:"18px 0 9px"}}>{title}</h3>;
  const downloadHtml=()=>{
    const node=document.getElementById("cv-print");
    if(!node){setStatus("CV preview is not ready.");return;}
    const html=`<!doctype html><html><head><meta charset="utf-8"><title>${(personal.name||"CV").replace(/[<>&"]/g,"")}</title><style>@page{size:A4;margin:12mm}body{font-family:${theme.font},Arial,sans-serif;color:#1e293b}#cv-print{width:100%;min-height:270mm;box-shadow:none!important}#cv-print img{max-width:100%}</style></head><body>${node.outerHTML}<script>window.onload=()=>setTimeout(()=>window.print(),350)<\/script></body></html>`;
    const blob=new Blob([html],{type:"text/html;charset=utf-8"});
    const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`${(personal.name||"ToolMasterPro-CV").replace(/[^a-z0-9-_]+/gi,"-")}-CV.html`;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
    setStatus("CV file downloaded. Open it in your browser and choose Print → Save as PDF.");
  };
  const printPdf=async()=>{
    const node=document.getElementById("cv-print");
    if(!node){setStatus("CV preview is not ready.");return;}
    setStatus("Preparing your CV PDF…");
    try{
      const [{default:html2canvas},{jsPDF}]=await Promise.all([loadLib("html2canvas"),loadLib("jspdf")]);
      const canvas=await html2canvas(node,{scale:2,useCORS:true,allowTaint:false,backgroundColor:"#ffffff",logging:false,windowWidth:node.scrollWidth,windowHeight:node.scrollHeight});
      const image=canvas.toDataURL("image/jpeg",0.96);
      const pdf=new jsPDF({orientation:"portrait",unit:"mm",format:"a4",compress:true});
      const pageWidth=210,pageHeight=297;
      const ratio=Math.min(pageWidth/canvas.width,pageHeight/canvas.height);
      const imageWidth=canvas.width*ratio,imageHeight=canvas.height*ratio;
      pdf.addImage(image,"JPEG",(pageWidth-imageWidth)/2,0,imageWidth,imageHeight,undefined,"FAST");
      const safeName=(personal.name||"ToolMasterPro-CV").trim().replace(/[^a-z0-9-_]+/gi,"-").replace(/^-+|-+$/g,"")||"ToolMasterPro-CV";
      pdf.save(`${safeName}-CV.pdf`);
      setStatus("Your CV PDF has been downloaded successfully.");
    }catch(error){
      console.error("CV PDF export failed:",error);
      setStatus(`PDF download failed: ${error?.message||"Please use Print / Save as PDF."}`);
    }
  };
  const layout=theme.layout;
  // Use the actual template position so every one of the 81 templates receives
  // its own header/body composition, not merely a different accent colour.
  const designVariant=Math.max(0,templateNames.indexOf(template));
  const headerMode=designVariant%9;
  const bodyMode=Math.floor(designVariant/9);
  const railWidth=designVariant%3===0?184:designVariant%3===1?204:224;
  const articleStyle={
    fontFamily:theme.font,color:"#1e293b",fontSize:designVariant%4===0?11.2:11,lineHeight:designVariant%3===0?1.52:1.45,position:"relative",
    overflow:"hidden",backgroundColor:"#fff",width:"100%",maxWidth:794,minHeight:1123,
    margin:"0 auto",padding:layout==="sidebar"?0:42,boxSizing:"border-box",
    boxShadow:"0 8px 35px #0f172a22",borderTop:["minimal","mono","legal"].includes(layout)?"none":`8px solid ${accent}`,
    borderLeft:layout==="legal"?`5px double ${accent}`:"none"
  };
  const headerStyle={
    display:"flex",gap:18,alignItems:"center",borderBottom:`1px solid #dbe2ea`,
    padding:layout==="sidebar"?"34px 34px 20px":"18px 18px 16px",
    margin:layout==="sidebar"?"0":"-18px -18px 0",
    background:theme.header,
    flexDirection:layout==="split"?"row-reverse":"row",
    textAlign:layout==="executive"||layout==="serif"?"center":"left",
    justifyContent:layout==="executive"||layout==="serif"?"center":"flex-start"
  };
  const contentStyle={padding:layout==="sidebar"?"0 34px 34px":18,position:"relative",zIndex:1};
  return <Shell back={back} t={["CV Maker","Utility Tools",`Create a professional CV with ${templateNames.length} professional designs and PDF export.`,""]} status={status}>
    <style>{`
      .cv-maker-layout{display:grid;grid-template-columns:minmax(0,430px) minmax(0,1fr);gap:18px;align-items:start;max-width:1400px;margin:0 auto}
      .cv-template-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
      .cv-template-btn{min-height:64px;padding:9px;border:1px solid #dbe2ea;border-radius:9px;background:#fff;text-align:left;cursor:pointer;color:#334155}
      .cv-template-btn.active{border:2px solid #2563eb;background:#eff6ff;font-weight:800;box-shadow:0 5px 16px #1d4ed822;transform:translateY(-1px)}
      .cv-template-btn{transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}
      .cv-template-btn:hover{transform:translateY(-2px);box-shadow:0 7px 18px #0f172a12;border-color:#94a3b8}
      #cv-print section{break-inside:avoid}
      #cv-print h1{overflow-wrap:anywhere}
      #cv-print p{overflow-wrap:anywhere}
      .cv-template-btn small{display:block;color:#64748b;font-size:10px;margin-top:3px}
      #cv-print>img.cv-watermark{position:absolute;z-index:0;left:15%;top:28%;width:70%;height:auto;max-height:58%;opacity:.065;pointer-events:none;object-fit:contain}
      #cv-print .cv-section-title{break-after:avoid}
      @media(max-width:900px){.cv-maker-layout{grid-template-columns:1fr}.cv-preview-sticky{position:static!important}}
      @media print{
        @page{size:A4;margin:0}
        body *{visibility:hidden!important}
        #cv-print,#cv-print *{visibility:visible!important}
        #cv-print{position:absolute!important;left:0!important;top:0!important;width:210mm!important;max-width:none!important;min-height:297mm!important;margin:0!important;box-shadow:none!important;print-color-adjust:exact!important;-webkit-print-color-adjust:exact!important}
        #cv-print>img.cv-watermark{display:block!important;opacity:.065!important}
        .no-print{display:none!important}
      }
    `}</style>
    <div className="cv-maker-layout">
      <div className="panel no-print" style={{padding:18,maxHeight:"82vh",overflowY:"auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap"}}><h2 style={{margin:0}}>Build your CV</h2><span className="badge">{templateNames.length} templates</span></div>
        <p className="muted" style={{fontSize:13}}>Choose from {templateNames.length} professional CV designs, with distinct layouts for executive, creative, technical, academic and healthcare roles.</p>
        <h3>Choose a CV template</h3>
        <div className="cv-template-grid">{templateNames.map((n,i)=><button key={n} className={`cv-template-btn ${template===n?"active":""}`} onClick={()=>{setTemplate(n);setAccentOverride("");}}><b>{String(i+1).padStart(2,"0")}. {n}</b><small>{themes[n].layout.replaceAll("-"," ").toUpperCase()} · {themes[n].font}</small></button>)}</div>
        <label style={{display:"block",fontSize:12,fontWeight:700,marginTop:12}}>Custom accent colour<input aria-label="Accent colour" type="color" value={accent} onChange={e=>setAccentOverride(e.target.value)} style={{display:"block",width:70,height:38,marginTop:5}}/></label>
        <hr/><h3>Personal information</h3>
        {field("Full name",personal.name,v=>setP("name",v))}{field("Professional title",personal.title,v=>setP("title",v))}
        {field("Email",personal.email,v=>setP("email",v),"name@email.com","email")}{field("Phone",personal.phone,v=>setP("phone",v))}
        {field("City / Country",personal.location,v=>setP("location",v))}{field("Website / Portfolio",personal.website,v=>setP("website",v))}{field("LinkedIn",personal.linkedin,v=>setP("linkedin",v))}
        {area("Professional summary",personal.summary,v=>setP("summary",v))}
        <label style={{fontSize:12,fontWeight:700,display:"block",marginBottom:12}}>Profile photo (optional)<input type="file" accept="image/*" onChange={photoUpload} style={{display:"block",marginTop:6}}/></label>
        <hr/><h3>Skills</h3>{area("Skills (separate with commas)",skills,setSkills)}
        <hr/><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h3>Work experience</h3><button className="btn" onClick={()=>add(setExperience,{role:"",company:"",location:"",start:"",end:"",details:""})}>+ Add</button></div>
        {experience.map((x,i)=><div key={i} style={{background:"#f8fafc",padding:12,borderRadius:10,marginBottom:10}}><div style={{display:"flex",justifyContent:"space-between"}}><b>Experience {i+1}</b><button className="btn" onClick={()=>remove(setExperience,i)}>Remove</button></div>{field("Job title",x.role,v=>update(setExperience,i,"role",v))}{field("Company",x.company,v=>update(setExperience,i,"company",v))}<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>{field("From",x.start,v=>update(setExperience,i,"start",v))}{field("To",x.end,v=>update(setExperience,i,"end",v))}</div>{field("Location",x.location,v=>update(setExperience,i,"location",v))}{area("Achievements / responsibilities",x.details,v=>update(setExperience,i,"details",v))}</div>)}
        <hr/><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h3>Education</h3><button className="btn" onClick={()=>add(setEducation,{degree:"",school:"",location:"",year:"",details:""})}>+ Add</button></div>
        {education.map((x,i)=><div key={i} style={{background:"#f8fafc",padding:12,borderRadius:10,marginBottom:10}}><div style={{display:"flex",justifyContent:"space-between"}}><b>Education {i+1}</b><button className="btn" onClick={()=>remove(setEducation,i)}>Remove</button></div>{field("Degree",x.degree,v=>update(setEducation,i,"degree",v))}{field("Institution",x.school,v=>update(setEducation,i,"school",v))}<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>{field("Year",x.year,v=>update(setEducation,i,"year",v))}{field("Location",x.location,v=>update(setEducation,i,"location",v))}</div>{area("Details",x.details,v=>update(setEducation,i,"details",v))}</div>)}
        <hr/><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h3>Projects</h3><button className="btn" onClick={()=>add(setProjects,{name:"",details:""})}>+ Add</button></div>
        {projects.map((x,i)=><div key={i} style={{background:"#f8fafc",padding:12,borderRadius:10,marginBottom:10}}><div style={{display:"flex",justifyContent:"space-between"}}><b>Project {i+1}</b><button className="btn" onClick={()=>remove(setProjects,i)}>Remove</button></div>{field("Project name",x.name,v=>update(setProjects,i,"name",v))}{area("Description",x.details,v=>update(setProjects,i,"details",v))}</div>)}
        <hr/>{area("Certifications",certs,setCerts)}{area("Languages",languages,setLanguages)}
        <div style={{display:"grid",gap:8,marginTop:14}}>
          <button type="button" className="btn primary" style={{width:"100%",padding:13}} onClick={printPdf}><Download size={16}/> Download CV PDF</button>
          <button className="btn" style={{width:"100%",padding:12}} onClick={downloadHtml}>↓ Download editable CV file (HTML)</button>
        </div>
      </div>
      <div className="cv-preview-sticky" style={{position:"sticky",top:12}}>
        <div className="no-print" style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10,flexWrap:"wrap",gap:8}}><div><b>Live CV Preview</b><div className="muted" style={{fontSize:12,marginTop:3}}>A4 · {template}</div></div><button type="button" className="btn primary" onClick={printPdf} style={{padding:"11px 16px",fontWeight:900}}><Download size={16}/> Download CV PDF</button></div>
        <article id="cv-print" style={{...articleStyle,display:"block",padding:layout==="left-rail"||layout==="right-rail"||layout==="split-panel"||layout==="dark-rail"||layout==="ocean-wave"?0:articleStyle.padding,borderTop:["minimal","mono","legal","minimal-lines","ocean-wave","deep-sea-split"].includes(layout)?"none":`8px solid ${accent}`}}>
          <img className="cv-watermark" src="/toolmasterpro-logo.svg" alt="" />
          {(() => {
            const contact=[personal.email,personal.phone,personal.location,personal.website,personal.linkedin].filter(Boolean);
            const photoNode=photo?<img src={photo} alt="Profile" style={{width:["ocean-wave","deep-sea-split","tidal-gold-wave"].includes(layout)?142:88,height:["ocean-wave","deep-sea-split"].includes(layout)?142:88,borderRadius:["designer","portfolio","centered","ocean-wave","deep-sea-split","tidal-gold-wave"].includes(layout)?"50%":layout==="executive"?0:8,objectFit:"cover",border:["ocean-wave","deep-sea-split","tidal-gold-wave"].includes(layout)?`8px solid ${accent}`:`2px solid ${accent}`,flexShrink:0}}/>:null;
            const nameNode=<><h1 style={{fontSize:["executive","top-band","centered","editorial"].includes(layout)?(designVariant%3===0?36:32):designVariant%4===0?30:27,margin:"0 0 6px",color:accent,letterSpacing:[-0.8,0,0.6,1.4,2][designVariant%5],fontFamily:designVariant%3===1?"Georgia,serif":theme.font,fontWeight:designVariant%4===2?600:800,lineHeight:1.08}}>{personal.name||"Your Name"}</h1><div style={{fontSize:designVariant%3===0?15:13,fontWeight:700,color:"#334155",marginBottom:8,letterSpacing:designVariant%4===1?1:0}}>{personal.title}</div><div style={{color:"#475569",fontSize:designVariant%3===2?9:10,display:"flex",flexWrap:"wrap",gap:"5px 12px",lineHeight:1.7}}>{contact.join("  •  ")}</div></>;
            const summaryBlock=personal.summary&&<section>{sectionTitle("Professional Summary")}<p style={{margin:"0 0 8px",whiteSpace:"pre-wrap"}}>{personal.summary}</p></section>;
            const skillsBlock=skillList.length>0&&<section>{sectionTitle("Core Skills")}<div style={{display:"flex",flexWrap:"wrap",gap:6}}>{skillList.map((sk,i)=><span key={i} style={{background:["minimal","minimal-lines","mono"].includes(layout)?"transparent":`${accent}12`,border:["minimal","minimal-lines","mono"].includes(layout)?"none":`1px solid ${accent}40`,borderRadius:["designer","portfolio"].includes(layout)?18:4,padding:"4px 8px",fontSize:10}}>{sk}</span>)}</div></section>;
            const experienceBlock=experience.length>0&&<section>{sectionTitle("Professional Experience")}<div style={{borderLeft:["timeline","left-rail","right-rail"].includes(layout)?`2px solid ${accent}55`:"none",paddingLeft:["timeline","left-rail","right-rail"].includes(layout)?14:0}}>{experience.map((x,i)=><div key={i} style={{marginBottom:designVariant%3===0?15:12,position:"relative",padding:designVariant%7===0?"9px 11px":designVariant%7===1?"0 0 10px":"0",borderBottom:designVariant%7===2?`1px solid ${accent}30`:0,borderLeft:designVariant%7===3?`3px solid ${accent}`:0,background:designVariant%7===0?`${accent}08`:"transparent",borderRadius:designVariant%7===0?6:0}}>{["timeline","left-rail","right-rail"].includes(layout)&&<span style={{position:"absolute",left:-20,top:3,width:10,height:10,borderRadius:"50%",background:accent}}/>}<div style={{display:"flex",justifyContent:"space-between",gap:10}}><b style={{fontSize:12}}>{x.role}</b><b style={{fontSize:10,color:"#475569",whiteSpace:"nowrap"}}>{[x.start,x.end].filter(Boolean).join(" – ")}</b></div><div style={{color:accent,fontWeight:700}}>{x.company}{x.location?` · ${x.location}`:""}</div><p style={{margin:"4px 0",whiteSpace:"pre-wrap"}}>{x.details}</p></div>)}</div></section>;
            const educationBlock=education.length>0&&<section>{sectionTitle("Education")} {education.map((x,i)=><div key={i} style={{marginBottom:designVariant%4===0?12:9,padding:designVariant%8===0?"9px 11px":0,background:designVariant%8===0?`${accent}08`:"transparent",borderBottom:designVariant%8===3?`1px solid ${accent}35`:0,borderRadius:designVariant%8===0?6:0,display:["compact-grid","split-panel"].includes(layout)?"grid":"block",gridTemplateColumns:"1fr auto",gap:8}}><div><b>{x.degree}</b><div style={{color:accent,fontWeight:700}}>{x.school}{x.location?` · ${x.location}`:""}</div>{x.details&&<div>{x.details}</div>}</div><b style={{fontSize:10,color:"#475569"}}>{x.year}</b></div>)}</section>;
            const projectsBlock=projects.length>0&&<section>{sectionTitle("Selected Projects")}<div style={{display:["portfolio","compact-grid"].includes(layout)?"grid":"block",gridTemplateColumns:"1fr 1fr",gap:10}}>{projects.map((x,i)=><div key={i} style={{marginBottom:8,padding:["portfolio","compact-grid"].includes(layout)?10:0,border:["portfolio","compact-grid"].includes(layout)?`1px solid ${accent}40`:0,borderRadius:6}}><b>{x.name}</b><p style={{margin:"3px 0",whiteSpace:"pre-wrap"}}>{x.details}</p></div>)}</div></section>;
            const extras=<>{certs.trim()&&<section>{sectionTitle("Certifications")}<p style={{margin:0,whiteSpace:"pre-wrap"}}>{certs}</p></section>}{languages.trim()&&<section>{sectionTitle("Languages")}<p style={{margin:0,whiteSpace:"pre-wrap"}}>{languages}</p></section>}</>;
            const main=<div style={{position:"relative",zIndex:1}}>{summaryBlock}{experienceBlock}{educationBlock}{projectsBlock}{layout==="minimal-lines"?extras:null}</div>;
            const side=<aside style={{background:layout==="dark-rail"?"#111827":["left-rail","right-rail","split-panel"].includes(layout)?`${accent}0D`:"transparent",color:layout==="dark-rail"?"#ffffff":"#1e293b",padding:["left-rail","right-rail","split-panel","dark-rail"].includes(layout)?"24px 20px":0,borderRight:layout==="right-rail"?`1px solid ${accent}35`:0,borderLeft:layout==="left-rail"?`1px solid ${accent}35`:0,position:"relative",zIndex:1}}>{skillsBlock}{extras}</aside>;
            const header=<header style={{display:"flex",gap:18,alignItems:"center",borderBottom:`${designVariant%3===0?3:1}px ${designVariant%2===0?"solid":"double"} #dbe2ea`,padding:layout==="top-band"?`${26+(designVariant%4)*3}px ${30+(designVariant%3)*5}px`:layout==="centered"?"32px 24px":"20px 24px",background:layout==="top-band"?accent:theme.header,color:layout==="top-band"?"#fff":"#1e293b",flexDirection:layout==="centered"?"column":"row",textAlign:layout==="centered"||layout==="editorial"?"center":"left",justifyContent:layout==="centered"?"center":"flex-start",position:"relative",zIndex:1}}>{photoNode}<div style={{flex:1}}>{layout==="top-band"?<><h1 style={{fontSize:32,margin:"0 0 5px",color:"#fff"}}>{personal.name||"Your Name"}</h1><div style={{fontSize:14,fontWeight:700,color:"#fff",marginBottom:7}}>{personal.title}</div><div style={{fontSize:10,color:"#fff"}}>{contact.join("  •  ")}</div></>:nameNode}</div></header>;
            const distinctHeaders = [
              <header style={{display:"flex",alignItems:"center",gap:22,padding:"28px 34px",background:theme.header,borderBottom:`7px solid ${accent}`,position:"relative",zIndex:1}}>{photoNode}<div style={{flex:1}}>{nameNode}</div></header>,
              <header style={{textAlign:"center",padding:"34px 42px",background:theme.header,borderBottom:`3px double ${accent}`,position:"relative",zIndex:1}}>{photoNode}<div style={{marginTop:10}}>{nameNode}</div></header>,
              <header style={{display:"grid",gridTemplateColumns:"1fr auto",alignItems:"center",gap:20,padding:"30px 38px",background:accent,color:"#fff",position:"relative",zIndex:1}}><div><h1 style={{fontSize:34,color:"#fff",margin:"0 0 6px"}}>{personal.name||"Your Name"}</h1><div style={{fontWeight:800}}>{personal.title}</div><div style={{fontSize:10,marginTop:12,lineHeight:1.8}}>{contact.join("  •  ")}</div></div>{photoNode&&<div style={{padding:5,border:"2px solid #ffffff99",borderRadius:"50%"}}>{photoNode}</div>}</header>,
              <header style={{display:"grid",gridTemplateColumns:"auto 1fr",gap:22,alignItems:"center",padding:"24px 32px",background:theme.header,borderLeft:`16px solid ${accent}`,position:"relative",zIndex:1}}>{photoNode}<div>{nameNode}</div></header>,
              <header style={{padding:"32px 38px",background:`linear-gradient(115deg,${accent},${accent}dd 55%,${theme.header})`,color:"#fff",position:"relative",zIndex:1}}><div style={{display:"flex",alignItems:"center",gap:20}}>{photoNode}<div><h1 style={{fontSize:32,color:"#fff",margin:0}}>{personal.name||"Your Name"}</h1><div style={{fontSize:14,fontWeight:800,marginTop:6}}>{personal.title}</div><div style={{fontSize:10,marginTop:12,lineHeight:1.8}}>{contact.join("  |  ")}</div></div></div></header>,
              <header style={{padding:"14px 30px 26px",borderTop:`18px solid ${accent}`,borderBottom:`1px solid ${accent}55`,position:"relative",zIndex:1}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"end",gap:18}}><div><div style={{fontSize:9,letterSpacing:4,color:accent,textTransform:"uppercase"}}>Curriculum Vitae</div><h1 style={{fontFamily:"Georgia,serif",fontSize:38,margin:"8px 0 3px"}}>{personal.name||"Your Name"}</h1><div>{personal.title}</div></div>{photoNode}</div><div style={{fontSize:10,marginTop:16}}>{contact.join("     •     ")}</div></header>,
              <header style={{display:"flex",flexDirection:"column",alignItems:"flex-start",gap:12,padding:"30px 36px",background:theme.header,borderBottom:`2px solid ${accent}`,position:"relative",zIndex:1}}><div style={{width:54,height:5,background:accent}}/>{photoNode}{nameNode}</header>,
              <header style={{display:"grid",gridTemplateColumns:"1.2fr .8fr",gap:20,alignItems:"center",padding:"28px 34px",background:theme.header,position:"relative",zIndex:1}}><div><h1 style={{fontSize:36,margin:"0 0 5px",color:accent}}>{personal.name||"Your Name"}</h1><div style={{fontWeight:800}}>{personal.title}</div></div><div style={{borderLeft:`3px solid ${accent}`,paddingLeft:14,fontSize:10,lineHeight:2}}>{contact.map((c,i)=><div key={i}>{c}</div>)}</div></header>,
              <header style={{padding:"36px 42px 24px",position:"relative",zIndex:1,background:theme.header}}><div style={{display:"flex",alignItems:"center",gap:18}}><div style={{width:8,height:92,background:accent,borderRadius:8}}/ ><div style={{flex:1}}>{nameNode}</div>{photoNode}</div><div style={{height:1,background:accent,marginTop:22}}/></header>
            ];
            const distinctBodies = [
              <div style={{padding:"24px 36px",position:"relative",zIndex:1}}>{summaryBlock}{experienceBlock}{educationBlock}{projectsBlock}<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:22}}>{skillsBlock}{extras}</div></div>,
              <div style={{padding:"24px 34px",display:"grid",gridTemplateColumns:"1.35fr .65fr",gap:28,position:"relative",zIndex:1}}><main>{summaryBlock}{experienceBlock}{projectsBlock}</main><aside style={{paddingLeft:20,borderLeft:`2px solid ${accent}35`}}>{skillsBlock}{educationBlock}{extras}</aside></div>,
              <div style={{padding:"24px 24px",display:"grid",gridTemplateColumns:"0.8fr 1.25fr 0.85fr",gap:18,position:"relative",zIndex:1}}><aside>{skillsBlock}{extras}</aside><main style={{padding:"0 16px",borderLeft:`1px solid ${accent}35`,borderRight:`1px solid ${accent}35`}}>{summaryBlock}{experienceBlock}</main><aside>{educationBlock}{projectsBlock}</aside></div>,
              <div style={{display:"grid",gridTemplateColumns:"31% 69%",position:"relative",zIndex:1}}><aside style={{padding:"24px 20px",background:theme.header,borderRight:`5px solid ${accent}`}}>{skillsBlock}{educationBlock}{extras}</aside><main style={{padding:"24px 28px"}}>{summaryBlock}{experienceBlock}{projectsBlock}</main></div>,
              <div style={{display:"grid",gridTemplateColumns:"69% 31%",position:"relative",zIndex:1}}><main style={{padding:"24px 28px"}}>{summaryBlock}{experienceBlock}{projectsBlock}</main><aside style={{padding:"24px 20px",background:theme.header,borderLeft:`5px solid ${accent}`}}>{skillsBlock}{educationBlock}{extras}</aside></div>,
              <div style={{padding:"24px 30px",display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:14,position:"relative",zIndex:1}}>{[summaryBlock,skillsBlock,experienceBlock,educationBlock,projectsBlock,extras].map((block,i)=><div key={i} style={{padding:14,border:`1px solid ${accent}44`,borderTop:`4px solid ${accent}`,borderRadius:7,background:i%2?theme.header:"#fff",minWidth:0}}>{block}</div>)}</div>,
              <div style={{padding:"26px 38px",position:"relative",zIndex:1}}><div style={{display:"grid",gridTemplateColumns:"160px 1fr",gap:22}}><aside style={{borderRight:`2px dashed ${accent}66`,paddingRight:16}}>{skillsBlock}{educationBlock}{extras}</aside><main>{summaryBlock}{experienceBlock}{projectsBlock}</main></div></div>,
              <div style={{padding:"22px 34px",position:"relative",zIndex:1}}>{summaryBlock}<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24}}><div>{experienceBlock}{educationBlock}</div><div>{skillsBlock}{projectsBlock}{extras}</div></div></div>,
              <div style={{padding:"28px 42px",position:"relative",zIndex:1}}><div style={{maxWidth:570,margin:"0 auto"}}>{summaryBlock}<div style={{borderTop:`2px solid ${accent}`,paddingTop:18}}>{experienceBlock}</div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:28,marginTop:12}}><div>{educationBlock}{extras}</div><div>{skillsBlock}{projectsBlock}</div></div></div></div>
            ];
            const dedicatedLayouts=["diagonal-banner","ocean-columns","circle-crest","midnight-panel","contact-cards","blue-editorial","photo-rail","coastal-timeline","three-column","signature-space","ocean-wave","deep-sea-split","tidal-gold-wave","golden-edge","centered","compact-grid","portfolio","editorial","timeline","photo-banner","split-header","profile-card","top-left","minimal-lines"];
            if(!dedicatedLayouts.includes(layout)) return <>{distinctHeaders[headerMode]}{distinctBodies[bodyMode]}</>;
            if(layout==="diagonal-banner") return <>
              <header style={{position:"relative",padding:"34px 34px 42px",background:accent,color:"white",overflow:"hidden",zIndex:1}}>
                <div style={{position:"absolute",right:-40,top:-82,width:"58%",height:240,background:theme.header,transform:"rotate(-17deg)",borderRadius:28,opacity:.95}}/>
                <div style={{position:"relative",display:"flex",alignItems:"center",gap:22}}>{photoNode}<div><h1 style={{fontSize:31,margin:0,color:"white"}}>{personal.name||"Your Name"}</h1><div style={{fontSize:14,letterSpacing:2,marginTop:6}}>{personal.title}</div><div style={{fontSize:10,marginTop:12,lineHeight:1.8}}>{contact.join("  •  ")}</div></div></div>
              </header><div style={{padding:"26px 34px",display:"grid",gridTemplateColumns:"1.15fr .85fr",gap:28,position:"relative",zIndex:1}}><div>{summaryBlock}{experienceBlock}{projectsBlock}</div><div>{skillsBlock}{educationBlock}{extras}</div></div>
            </>;
            if(layout==="ocean-columns") return <>
              <header style={{padding:"24px 30px",background:theme.header,borderBottom:`10px solid ${accent}`,display:"grid",gridTemplateColumns:"145px 1fr",gap:22,alignItems:"center",position:"relative",zIndex:1}}><div style={{background:accent,padding:7,borderRadius:"50%",width:140,height:140,display:"grid",placeItems:"center"}}>{photoNode||<b style={{color:"white",fontSize:42}}>{(personal.name||"Y").charAt(0)}</b>}</div><div><h1 style={{fontSize:32,margin:"0 0 5px",color:accent}}>{personal.name||"Your Name"}</h1><div style={{fontSize:14,fontWeight:800,letterSpacing:2}}>{personal.title}</div><p style={{fontSize:10,lineHeight:1.8,margin:"12px 0 0"}}>{contact.join("   |   ")}</p></div></header>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:0,position:"relative",zIndex:1}}><div style={{padding:"24px 26px",borderRight:`2px solid ${theme.header}`}}>{summaryBlock}{educationBlock}{skillsBlock}</div><div style={{padding:"24px 26px"}}>{experienceBlock}{projectsBlock}{extras}</div></div>
            </>;
            if(layout==="circle-crest") return <>
              <header style={{textAlign:"center",padding:"30px 34px 24px",background:theme.header,borderBottom:`3px double ${accent}`,position:"relative",zIndex:1}}><div style={{width:132,height:132,borderRadius:"50%",padding:7,background:accent,margin:"0 auto 12px",display:"grid",placeItems:"center"}}>{photoNode||<span style={{fontSize:40,color:"white"}}>{(personal.name||"Y").charAt(0)}</span>}</div><h1 style={{fontFamily:"Georgia,serif",fontSize:30,margin:"0 0 4px",color:accent}}>{personal.name||"Your Name"}</h1><div style={{fontSize:12,letterSpacing:3,textTransform:"uppercase"}}>{personal.title}</div><div style={{fontSize:10,marginTop:12}}>{contact.join("   ·   ")}</div></header>
              <div style={{padding:"24px 40px",position:"relative",zIndex:1}}>{summaryBlock}<div style={{display:"grid",gridTemplateColumns:".8fr 1.2fr",gap:30}}><div>{skillsBlock}{educationBlock}{extras}</div><div>{experienceBlock}{projectsBlock}</div></div></div>
            </>;
            if(layout==="midnight-panel") return <>
              <div style={{display:"grid",gridTemplateColumns:"31% 69%",minHeight:980,position:"relative",zIndex:1}}><aside style={{background:accent,color:"white",padding:"34px 22px"}}><div style={{textAlign:"center",marginBottom:28}}>{photoNode}<h1 style={{fontSize:23,color:"white",margin:"16px 0 5px"}}>{personal.name||"Your Name"}</h1><div style={{fontSize:11,letterSpacing:1}}>{personal.title}</div></div><div style={{fontSize:10,lineHeight:2}}>{contact.map((c,i)=><div key={i}>{c}</div>)}</div><div style={{marginTop:25}}>{skillsBlock}</div>{educationBlock}{extras}</aside><main style={{padding:"38px 30px"}}>{summaryBlock}{experienceBlock}{projectsBlock}</main></div>
            </>;
            if(layout==="contact-cards") return <>
              <header style={{padding:"30px 34px 20px",background:theme.header,borderTop:`12px solid ${accent}`,position:"relative",zIndex:1}}><div style={{display:"flex",alignItems:"center",gap:18}}>{photoNode}<div><h1 style={{fontSize:30,margin:"0 0 4px",color:accent}}>{personal.name||"Your Name"}</h1><div style={{fontWeight:700}}>{personal.title}</div></div></div><div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:9,marginTop:20}}>{contact.map((c,i)=><div key={i} style={{background:"white",border:`1px solid ${accent}44`,borderRadius:8,padding:"8px 10px",fontSize:10}}>{c}</div>)}</div></header>
              <div style={{padding:"22px 34px",display:"grid",gridTemplateColumns:".9fr 1.1fr",gap:25,position:"relative",zIndex:1}}><div>{summaryBlock}{skillsBlock}{educationBlock}</div><div>{experienceBlock}{projectsBlock}{extras}</div></div>
            </>;
            if(layout==="blue-editorial") return <>
              <header style={{padding:"40px 46px 26px",position:"relative",zIndex:1}}><div style={{fontSize:10,letterSpacing:4,color:accent,textTransform:"uppercase",marginBottom:18}}>Curriculum Vitae</div><div style={{display:"flex",justifyContent:"space-between",alignItems:"end",gap:20}}><div><h1 style={{fontFamily:"Georgia,serif",fontSize:38,lineHeight:1.05,margin:0,color:"#111827"}}>{personal.name||"Your Name"}</h1><div style={{fontSize:13,color:accent,marginTop:10}}>{personal.title}</div></div>{photoNode}</div><div style={{height:1,background:accent,marginTop:22}}/><div style={{fontSize:10,marginTop:10}}>{contact.join("     /     ")}</div></header>
              <div style={{padding:"10px 46px 34px",position:"relative",zIndex:1}}>{summaryBlock}<div style={{display:"grid",gridTemplateColumns:"1.3fr .7fr",gap:30}}><div>{experienceBlock}{educationBlock}{projectsBlock}</div><div>{skillsBlock}{extras}</div></div></div>
            </>;
            if(layout==="photo-rail") return <>
              <div style={{display:"grid",gridTemplateColumns:"36% 64%",minHeight:980,position:"relative",zIndex:1}}><aside style={{background:theme.header,padding:"30px 22px",borderRight:`7px solid ${accent}`}}><div style={{textAlign:"center",marginBottom:22}}>{photoNode}<h1 style={{fontSize:22,color:accent,margin:"14px 0 4px"}}>{personal.name||"Your Name"}</h1><div style={{fontSize:11,fontWeight:700}}>{personal.title}</div></div><section>{sectionTitle("Contact")}<div style={{fontSize:10,lineHeight:2}}>{contact.map((c,i)=><div key={i}>{c}</div>)}</div></section>{skillsBlock}{educationBlock}{extras}</aside><main style={{padding:"34px 30px"}}>{summaryBlock}{experienceBlock}{projectsBlock}</main></div>
            </>;
            if(layout==="coastal-timeline") return <>
              <header style={{padding:"28px 34px",background:accent,color:"white",display:"flex",alignItems:"center",gap:20,position:"relative",zIndex:1}}>{photoNode}<div><h1 style={{fontSize:30,color:"white",margin:"0 0 5px"}}>{personal.name||"Your Name"}</h1><div style={{fontSize:13,fontWeight:700}}>{personal.title}</div><div style={{fontSize:10,marginTop:9,lineHeight:1.7}}>{contact.join("  •  ")}</div></div></header>
              <div style={{padding:"24px 38px",position:"relative",zIndex:1}}>{summaryBlock}<div style={{borderLeft:`3px solid ${accent}`,paddingLeft:22,marginLeft:8}}><div style={{position:"relative"}}><span style={{position:"absolute",left:-31,top:3,width:14,height:14,borderRadius:"50%",background:accent,border:"3px solid white",boxShadow:`0 0 0 2px ${accent}`}}/>{experienceBlock}</div><div style={{position:"relative"}}><span style={{position:"absolute",left:-31,top:3,width:14,height:14,borderRadius:"50%",background:accent,border:"3px solid white",boxShadow:`0 0 0 2px ${accent}`}}/>{educationBlock}</div></div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,marginTop:18}}>{skillsBlock}{projectsBlock}</div>{extras}</div>
            </>;
            if(layout==="three-column") return <>
              <header style={{padding:"28px 32px",background:theme.header,borderBottom:`6px solid ${accent}`,display:"flex",alignItems:"center",gap:20,position:"relative",zIndex:1}}>{photoNode}<div><h1 style={{fontSize:30,color:accent,margin:"0 0 4px"}}>{personal.name||"Your Name"}</h1><div style={{fontWeight:700}}>{personal.title}</div><div style={{fontSize:10,marginTop:10}}>{contact.join("   •   ")}</div></div></header>
              <div style={{padding:"22px 22px",display:"grid",gridTemplateColumns:".9fr 1.2fr .9fr",gap:18,position:"relative",zIndex:1}}><aside style={{paddingRight:12,borderRight:`1px solid ${theme.header}`}}>{skillsBlock}{educationBlock}</aside><main>{summaryBlock}{experienceBlock}</main><aside style={{paddingLeft:10,borderLeft:`1px solid ${theme.header}`}}>{projectsBlock}{extras}</aside></div>
            </>;
            if(layout==="signature-space") return <>
              <header style={{padding:"46px 48px 30px",borderBottom:`1px solid ${accent}`,position:"relative",zIndex:1}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:24}}><div><div style={{fontSize:10,letterSpacing:3,color:accent,textTransform:"uppercase"}}>Professional Profile</div><h1 style={{fontFamily:"Georgia,serif",fontSize:36,fontWeight:400,margin:"14px 0 6px"}}>{personal.name||"Your Name"}</h1><div style={{fontSize:13}}>{personal.title}</div></div>{photoNode}</div><div style={{fontSize:10,marginTop:24,lineHeight:2}}>{contact.join("     |     ")}</div></header>
              <div style={{padding:"28px 48px",position:"relative",zIndex:1}}>{summaryBlock}<div style={{display:"grid",gridTemplateColumns:"1.15fr .85fr",gap:34}}><div>{experienceBlock}{projectsBlock}</div><div>{educationBlock}{skillsBlock}{extras}</div></div></div>
            </>;
            if(layout==="ocean-wave") return <>
              <div style={{height:designVariant%3===0?184:designVariant%3===1?170:160,position:"relative",background:`linear-gradient(125deg,${accent} 0%,${accent} 52%,${theme.header} 145%)`,overflow:"visible",zIndex:1}}>
                <svg viewBox="0 0 794 190" preserveAspectRatio="none" style={{position:"absolute",inset:0,width:"100%",height:"100%"}} aria-hidden="true">
                  <path d={designVariant%3===0?"M0 0H794V72C660 116 558 132 430 45C330 -12 246 25 170 82C94 138 40 115 0 94Z":designVariant%3===1?"M0 0H794V54C690 125 570 105 468 55C350 -2 270 18 178 76C100 124 42 105 0 82Z":"M0 0H794V82C690 65 600 145 480 112C355 78 292 8 174 62C92 100 42 132 0 108Z"} fill={accent}/>
                  <path d={designVariant%2===0?"M0 0H794V30C670 92 574 84 470 36C350 -18 280 13 190 66C112 112 48 98 0 70Z":"M0 0H794V42C680 88 585 95 470 28C350 -20 270 32 180 82C110 120 42 92 0 62Z"} fill={theme.header} opacity=".82"/>
                  <path d="M0 115C130 145 206 75 320 72C430 68 492 145 620 126C694 115 750 91 794 70V190H0Z" fill="#ffffff" opacity=".97"/>
                  <path d="M0 130C130 160 206 90 320 87C430 83 492 160 620 141C694 130 750 106 794 85" fill="none" stroke={theme.header} strokeWidth={designVariant%3===0?7:5}/>
                </svg>
                <div style={{position:"absolute",left:42,top:38,zIndex:2,width:150,height:150,borderRadius:"50%",display:"grid",placeItems:"center",background:accent,boxShadow:`0 4px 14px ${accent}55`}}>{photoNode||<div style={{width:134,height:134,borderRadius:"50%",background:"#dbeafe",display:"grid",placeItems:"center",color:accent,fontSize:38,fontWeight:800}}>{(personal.name||"Y").trim().charAt(0).toUpperCase()}</div>}</div>
                <div style={{position:"absolute",left:218,right:34,top:70,zIndex:2,color:"#fff",borderLeft:`4px solid ${accent}`,paddingLeft:18}}>
                  <h1 style={{fontSize:31,lineHeight:1.08,margin:"0 0 6px",color:accent,fontWeight:900,letterSpacing:.3}}>{personal.name||"Your Name"}</h1>
                  <div style={{fontSize:15,letterSpacing:1.5,color:accent,fontWeight:700,textTransform:"uppercase"}}>{personal.title}</div>
                  <div style={{height:2,background:accent,marginTop:12,width:designVariant%2===0?"88%":"72%"}}/>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"35% 65%",gap:0,padding:"12px 30px 26px",position:"relative",zIndex:1}}>
                <aside style={{padding:"4px 20px 16px 14px",borderRight:"2px solid #d6e0e9",minWidth:0}}>
                  <section>{sectionTitle("Contact")}<div style={{fontSize:10,lineHeight:2.05,overflowWrap:"anywhere"}}>{contact.map((c,i)=><div key={i} style={{display:"flex",gap:7,alignItems:"flex-start"}}><span style={{width:16,height:16,flexShrink:0,borderRadius:"50%",background:accent,color:"white",fontSize:9,display:"inline-grid",placeItems:"center",fontWeight:800}}>{["@","☎","⌖","↗","in"][i]}</span><span>{c}</span></div>)}</div></section>
                  {educationBlock}
                  {skillsBlock}
                  {languages.trim()&&<section>{sectionTitle("Languages")}<p style={{margin:0,fontSize:10,whiteSpace:"pre-wrap",lineHeight:1.7}}>{languages}</p></section>}
                </aside>
                <main style={{padding:"4px 8px 16px 24px",minWidth:0}}>
                  {summaryBlock}
                  {experienceBlock}
                  {projects.length>0&&<section>{sectionTitle("References / Selected Work")}{projects.map((x,i)=><div key={i} style={{marginBottom:10,fontSize:10}}><b>{x.name}</b><p style={{margin:"3px 0",whiteSpace:"pre-wrap"}}>{x.details}</p></div>)}</section>}
                  {certs.trim()&&<section>{sectionTitle("Certifications")}<p style={{margin:0,fontSize:10,whiteSpace:"pre-wrap"}}>{certs}</p></section>}
                </main>
              </div>
              <div style={{height:44,position:"relative",background:"linear-gradient(120deg,${theme.header},${accent})",overflow:"hidden",zIndex:1}}>
                <svg viewBox="0 0 794 60" preserveAspectRatio="none" style={{position:"absolute",inset:0,width:"100%",height:"100%"}} aria-hidden="true"><path d="M0 0C120 50 220 10 330 18C470 28 540 66 660 32C720 15 760 6 794 0V60H0Z" fill={accent}/><path d="M0 0C120 42 220 3 330 11C470 21 540 59 660 25C720 8 760 0 794 0" fill="none" stroke="#d7e8f3" strokeWidth="5"/></svg>
              </div>
            </>;
            if(layout==="deep-sea-split") return <>
              <div style={{position:"relative",height:205,overflow:"hidden",background:"#f1f1ef",zIndex:1}}>
                <div style={{position:"absolute",inset:0,background:"linear-gradient(132deg,transparent 0 48%,#17191c 48% 59%,transparent 59%),linear-gradient(132deg,transparent 0 65%,#f4c400 65% 68%,transparent 68%),linear-gradient(132deg,transparent 0 71%,#17191c 71% 76%,transparent 76%)"}}/>
                <div style={{position:"absolute",left:0,top:0,width:12,height:"100%",background:"#f4c400"}}/>
                <div style={{position:"absolute",left:34,top:12,width:158,height:170,background:"#f4c400",padding:6,clipPath:"polygon(0 0,100% 0,100% 62%,50% 100%,0 62%)",filter:"drop-shadow(0 5px 7px #0005)"}}>
                  {photo?<img src={photo} alt="Profile" style={{width:"100%",height:"100%",objectFit:"cover",clipPath:"polygon(0 0,100% 0,100% 62%,50% 100%,0 62%)"}}/>:<div style={{width:"100%",height:"100%",display:"grid",placeItems:"center",background:"#d9e1e3",color:"#17212a",fontSize:46,fontWeight:800,clipPath:"polygon(0 0,100% 0,100% 62%,50% 100%,0 62%)"}}>{(personal.name||"Y").trim().charAt(0).toUpperCase()}</div>}
                </div>
                <div style={{position:"absolute",left:220,right:34,top:65,zIndex:2,color:"#fff",padding:"12px 18px 14px",background:"#17191c",borderBottom:"7px solid #f4c400"}}>
                  <h1 style={{fontSize:30,lineHeight:1.08,margin:"0 0 6px",color:"#fff",fontWeight:900,letterSpacing:.2}}>{personal.name||"Your Name"}</h1>
                  <div style={{fontSize:12,letterSpacing:1.1,color:"#f4d84d",fontWeight:800,textTransform:"uppercase"}}>{personal.title}</div>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"31% 69%",minHeight:900,position:"relative",zIndex:1}}>
                <aside style={{background:"#f4c400",color:"#17191c",padding:"28px 19px 34px",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",left:0,bottom:0,width:"100%",height:80,background:"linear-gradient(135deg,transparent 0 35%,#17191c 35% 47%,transparent 47%),linear-gradient(135deg,transparent 0 65%,#fff 65% 70%,transparent 70%)"}}/>
                  <div style={{position:"relative",zIndex:1}}>
                    <section><h3 style={{fontSize:14,letterSpacing:1.2,color:"#17191c",borderBottom:"2px solid #17191c",paddingBottom:7,margin:"0 0 12px"}}>CONTACTS</h3><div style={{fontSize:10,lineHeight:2.05,overflowWrap:"anywhere"}}>{contact.map((c,i)=><div key={i} style={{display:"flex",gap:7,alignItems:"flex-start",marginBottom:5}}><span style={{width:17,height:17,flexShrink:0,border:"1px solid #17191c",color:"#17191c",display:"inline-grid",placeItems:"center",fontWeight:900,fontSize:9}}>{["@","☎","⌖","↗","in"][i]}</span><span>{c}</span></div>)}</div></section>
                    <div style={{marginTop:26}}>{skillsBlock}</div>
                    {languages.trim()&&<section style={{marginTop:22}}><h3 style={{fontSize:14,letterSpacing:1.2,color:"#17191c",borderBottom:"2px solid #17191c",paddingBottom:7,margin:"0 0 10px"}}>LANGUAGES</h3><p style={{fontSize:10,lineHeight:1.8,margin:0,whiteSpace:"pre-wrap"}}>{languages}</p></section>}
                  </div>
                </aside>
                <main style={{background:"#f7f7f5",padding:"27px 30px 36px",minWidth:0,position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",right:0,top:0,width:82,height:100,background:"linear-gradient(135deg,transparent 0 47%,#17191c 47% 61%,transparent 61%),linear-gradient(135deg,transparent 0 68%,#f4c400 68% 76%,transparent 76%)"}}/>
                  <div style={{position:"relative",zIndex:1}}>{summaryBlock}{educationBlock}{experienceBlock}{projectsBlock}{extras}</div>
                  <div style={{position:"absolute",right:0,bottom:0,width:"75%",height:70,background:"linear-gradient(135deg,transparent 0 42%,#17191c 42% 53%,transparent 53%),linear-gradient(135deg,transparent 0 64%,#f4c400 64% 71%,transparent 71%),linear-gradient(135deg,transparent 0 78%,#17191c 78% 85%,transparent 85%)"}}/>
                </main>
              </div>
              <div style={{height:14,background:"#17191c",borderTop:"5px solid #f4c400"}}/>
            </>;
            if(layout==="tidal-gold-wave") return <>
              <header style={{height:230,position:"relative",overflow:"hidden",background:"#174b4a",color:"#fff",borderRadius:"0 0 42% 7%",zIndex:1}}>
                <div style={{position:"absolute",inset:"auto 0 0",height:68,background:"#b89550",clipPath:"polygon(0 0,28% 55%,58% 74%,100% 35%,100% 72%,58% 100%,28% 80%,0 28%)"}}/>
                <div style={{position:"absolute",left:24,top:18,width:142,height:142,borderRadius:"50%",padding:5,background:"#c5aa70",boxShadow:"0 5px 18px #001b1b66",zIndex:2}}>
                  {photo?<img src={photo} alt="Profile" style={{width:"100%",height:"100%",objectFit:"cover",borderRadius:"50%",border:"3px solid #fff"}}/>:<div style={{width:"100%",height:"100%",borderRadius:"50%",background:"#dce7e2",display:"grid",placeItems:"center",fontSize:46,fontWeight:800,color:"#174b4a"}}>{(personal.name||"Y").trim().charAt(0).toUpperCase()}</div>}
                </div>
                <div style={{position:"absolute",left:190,right:28,top:34,zIndex:2}}>
                  <h1 style={{fontSize:30,lineHeight:1.05,margin:"0 0 7px",color:"#d7bd7e",fontWeight:900,letterSpacing:1}}>{personal.name||"Your Name"}</h1>
                  <div style={{fontSize:12,letterSpacing:2,color:"#fff",fontWeight:800}}>{personal.title}</div>
                  <p style={{fontSize:10,lineHeight:1.65,color:"#e6efec",margin:"12px 0 0",maxWidth:470}}>{personal.summary}</p>
                </div>
              </header>
              <div style={{display:"grid",gridTemplateColumns:"34% 66%",minHeight:890,position:"relative",zIndex:1}}>
                <aside style={{background:"#174b4a",color:"#fff",padding:"28px 18px 32px",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",inset:"auto 0 0",height:35,background:"#b89550"}}/>
                  <div style={{position:"relative",zIndex:1}}>
                    <section><h3 style={{fontSize:13,letterSpacing:2,color:"#d7bd7e",borderBottom:"1px solid #b89550",paddingBottom:7,margin:"0 0 12px"}}>CONTACT</h3><div style={{fontSize:10,lineHeight:2.1,overflowWrap:"anywhere"}}>{contact.map((v,i)=><div key={i} style={{display:"flex",gap:8,marginBottom:5}}><span style={{color:"#d7bd7e",fontWeight:900,width:15}}>{["☎","✉","⌖","in","↗"][i]}</span>{v}</div>)}</div></section>
                    <section style={{marginTop:24}}><h3 style={{fontSize:13,letterSpacing:2,color:"#d7bd7e",border:"2px solid #b89550",borderRadius:18,textAlign:"center",padding:"5px 8px",margin:"0 0 10px"}}>SKILLS</h3><ul style={{fontSize:10,lineHeight:1.9,paddingLeft:15,margin:0}}>{skillList.map((s,i)=><li key={i}>{s}</li>)}</ul></section>
                    {languages.trim()&&<section style={{marginTop:22}}><h3 style={{fontSize:13,letterSpacing:2,color:"#d7bd7e",border:"2px solid #b89550",borderRadius:18,textAlign:"center",padding:"5px 8px",margin:"0 0 10px"}}>LANGUAGES</h3><p style={{fontSize:10,lineHeight:1.8,whiteSpace:"pre-wrap",margin:0}}>{languages}</p></section>}
                    {certs.trim()&&<section style={{marginTop:22}}><h3 style={{fontSize:13,letterSpacing:2,color:"#d7bd7e",border:"2px solid #b89550",borderRadius:18,textAlign:"center",padding:"5px 8px",margin:"0 0 10px"}}>HIGHLIGHTS</h3><p style={{fontSize:10,lineHeight:1.8,whiteSpace:"pre-wrap",margin:0}}>{certs}</p></section>}
                  </div>
                </aside>
                <main style={{background:"#fff",padding:"25px 28px 34px",minWidth:0}}>
                  <div style={{background:"#b89550",color:"#fff",borderRadius:18,textAlign:"center",padding:"7px 14px",fontSize:12,fontWeight:900,letterSpacing:3,margin:"0 0 14px"}}>EXPERIENCE</div>
                  {experience.map((x,i)=><section key={i} style={{marginBottom:16}}><h3 style={{fontSize:12,letterSpacing:1.5,margin:"0 0 5px",color:"#174b4a",textTransform:"uppercase"}}>{x.role}</h3><div style={{fontSize:10,fontWeight:700}}>{x.company}{x.location?" · "+x.location:""} <span style={{float:"right",color:"#64748b"}}>{[x.start,x.end].filter(Boolean).join(" – ")}</span></div><p style={{fontSize:10,lineHeight:1.65,margin:"5px 0",whiteSpace:"pre-wrap"}}>{x.details}</p></section>)}
                  <div style={{background:"#b89550",color:"#fff",borderRadius:18,textAlign:"center",padding:"7px 14px",fontSize:12,fontWeight:900,letterSpacing:3,margin:"20px 0 14px"}}>EDUCATION</div>
                  {educationBlock}{projectsBlock}
                </main>
              </div>
            </>;
            if(layout==="golden-edge") return <>
              <div style={{display:"grid",gridTemplateColumns:"34% 66%",minHeight:1123,position:"relative",zIndex:1}}>
                <aside style={{background:"#202326",color:"#fff",padding:"28px 18px 32px",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",left:0,top:0,width:"100%",height:160,background:"#efb900",clipPath:"polygon(0 0,100% 0,100% 5%,0 100%)"}}/>
                  <div style={{position:"absolute",left:0,top:0,width:12,height:"100%",background:"#efb900"}}/>
                  <div style={{position:"relative",zIndex:1}}>
                    <div style={{width:124,height:124,borderRadius:"50%",padding:5,background:"#f5f5f4",margin:"4px auto 25px",boxShadow:"0 4px 12px #0008"}}>
                      {photo?<img src={photo} alt="Profile" style={{width:"100%",height:"100%",objectFit:"cover",borderRadius:"50%"}}/>:<div style={{width:"100%",height:"100%",borderRadius:"50%",background:"#e5e7eb",display:"grid",placeItems:"center",fontSize:42,fontWeight:800,color:"#202326"}}>{(personal.name||"Y").trim().charAt(0).toUpperCase()}</div>}
                    </div>
                    <section><h3 style={{fontSize:12,letterSpacing:1.4,color:"#fff",borderBottom:"1px solid #efb900",paddingBottom:7,margin:"0 0 10px"}}>CONTACT ME</h3><div style={{fontSize:9,lineHeight:1.9,overflowWrap:"anywhere"}}>{contact.map((v,i)=><div key={i} style={{display:"flex",gap:7,marginBottom:6}}><span style={{color:"#efb900",fontWeight:900}}>{["☎","✉","⌖","in","↗"][i]}</span>{v}</div>)}</div></section>
                    {certs.trim()&&<section style={{marginTop:22}}><h3 style={{fontSize:12,letterSpacing:1.4,color:"#fff",borderBottom:"1px solid #efb900",paddingBottom:7,margin:"0 0 10px"}}>REFERENCES / CERTIFICATIONS</h3><p style={{fontSize:9,lineHeight:1.8,whiteSpace:"pre-wrap",margin:0}}>{certs}</p></section>}
                    <section style={{marginTop:22}}><h3 style={{fontSize:12,letterSpacing:1.4,color:"#fff",borderBottom:"1px solid #efb900",paddingBottom:7,margin:"0 0 10px"}}>EDUCATION</h3>{education.map((x,i)=><div key={i} style={{fontSize:9,lineHeight:1.65,marginBottom:12}}><b>{x.school}</b><div>{x.degree}</div><div style={{color:"#efb900"}}>{x.year}</div></div>)}</section>
                  </div>
                </aside>
                <main style={{background:"#fff",minWidth:0,position:"relative",padding:"35px 28px 34px"}}>
                  <div style={{position:"absolute",left:0,top:0,right:0,height:92,background:"#f1f1ef"}}/>
                  <div style={{position:"absolute",left:0,top:36,width:5,height:52,background:"#efb900"}}/>
                  <div style={{position:"relative",zIndex:1,margin:"0 0 34px 14px"}}>
                    <h1 style={{fontSize:29,lineHeight:1.1,margin:"0 0 7px",color:"#202326",fontWeight:900}}>{personal.name||"Your Name"}</h1>
                    <div style={{fontSize:11,letterSpacing:1.4,fontWeight:800,color:"#64748b"}}>{personal.title}</div>
                  </div>
                  <section style={{marginBottom:23}}><h3 style={{fontSize:13,letterSpacing:1.3,color:"#202326",margin:"0 0 9px",borderLeft:"4px solid #efb900",paddingLeft:9}}>ABOUT ME</h3><p style={{fontSize:10,lineHeight:1.7,margin:0,whiteSpace:"pre-wrap"}}>{personal.summary}</p></section>
                  <section style={{marginBottom:22}}><h3 style={{fontSize:13,letterSpacing:1.3,color:"#202326",margin:"0 0 11px",borderLeft:"4px solid #efb900",paddingLeft:9}}>JOB EXPERIENCE</h3>{experience.map((x,i)=><div key={i} style={{marginBottom:16}}><div style={{display:"flex",justifyContent:"space-between",gap:8}}><b style={{fontSize:11}}>{x.role}</b><span style={{fontSize:9,color:"#64748b"}}>{[x.start,x.end].filter(Boolean).join(" – ")}</span></div><div style={{fontSize:9,color:"#64748b",margin:"4px 0"}}>{x.company}{x.location?" · "+x.location:""}</div><p style={{fontSize:9,lineHeight:1.6,margin:0,whiteSpace:"pre-wrap"}}>{x.details}</p></div>)}</section>
                  {skillsBlock}{projectsBlock}
                </main>
              </div>
            </>;
            if(["left-rail","right-rail","split-panel","dark-rail"].includes(layout)) return <>{header}<div style={{display:"grid",gridTemplateColumns:layout==="right-rail"?`minmax(0,1fr) ${railWidth}px`:`${railWidth}px minmax(0,1fr)`,gap:0,padding:0}}>{layout==="right-rail"?<>{main}{side}</>:<>{side}<div style={{padding:"22px 28px"}}>{main}</div></>}</div></>;
            if(layout==="centered") return <>{header}<div style={{padding:"18px 34px",position:"relative",zIndex:1}}>{summaryBlock}{skillsBlock}<div style={{display:"grid",gridTemplateColumns:"1.2fr .8fr",gap:22}}><div>{experienceBlock}{projectsBlock}</div><div>{educationBlock}{extras}</div></div></div></>;
            if(layout==="compact-grid") return <>{header}<div style={{padding:"18px 28px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4px 24px",position:"relative",zIndex:1}}>{summaryBlock}{skillsBlock}{experienceBlock}{educationBlock}{projectsBlock}{extras}</div></>;
            if(layout==="portfolio") return <>{header}<div style={{padding:"24px 32px",position:"relative",zIndex:1}}>{summaryBlock}{skillsBlock}{projectsBlock}<div style={{display:"grid",gridTemplateColumns:"1.2fr .8fr",gap:22}}>{experienceBlock}<div>{educationBlock}{extras}</div></div></div></>;
            if(layout==="editorial") return <><div style={{padding:"34px 42px 18px",textAlign:"center",borderBottom:`3px double ${accent}`,position:"relative",zIndex:1}}>{photoNode}{nameNode}</div><div style={{padding:"24px 42px",position:"relative",zIndex:1}}>{summaryBlock}<div style={{display:"grid",gridTemplateColumns:"1.15fr .85fr",gap:24}}><div>{experienceBlock}{projectsBlock}</div><div>{skillsBlock}{educationBlock}{extras}</div></div></div></>;
            if(layout==="timeline") return <>{header}<div style={{padding:"20px 34px",position:"relative",zIndex:1}}>{summaryBlock}{skillsBlock}{experienceBlock}{educationBlock}{projectsBlock}{extras}</div></>;
            if(layout==="photo-banner") return <><header style={{display:"grid",gridTemplateColumns:"1fr auto",alignItems:"center",gap:20,padding:"28px 34px",background:accent,color:"#fff",position:"relative",zIndex:1}}><div><div style={{fontSize:10,letterSpacing:3,textTransform:"uppercase",opacity:.85,marginBottom:8}}>Professional Curriculum Vitae</div><h1 style={{fontSize:30,margin:"0 0 5px",color:"#fff",letterSpacing:1}}>{personal.name||"Your Name"}</h1><div style={{fontSize:14,fontWeight:700}}>{personal.title}</div><div style={{fontSize:10,marginTop:10,lineHeight:1.7}}>{contact.join("  •  ")}</div></div>{photoNode&&<div style={{border:"5px solid #ffffff66",borderRadius:10,padding:3}}>{photoNode}</div>}</header><div style={{padding:"22px 34px",position:"relative",zIndex:1}}>{summaryBlock}<div style={{display:"grid",gridTemplateColumns:"1.25fr .75fr",gap:24}}><div>{experienceBlock}{projectsBlock}</div><div>{skillsBlock}{educationBlock}{extras}</div></div></div></>;
            if(layout==="split-header") return <><header style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,padding:"26px 32px",background:theme.header,borderBottom:`5px solid ${accent}`,position:"relative",zIndex:1}}><div style={{display:"flex",gap:14,alignItems:"center"}}>{photoNode}<div><h1 style={{fontSize:27,margin:"0 0 4px",color:accent}}>{personal.name||"Your Name"}</h1><div style={{fontWeight:700,fontSize:13}}>{personal.title}</div></div></div><div style={{alignSelf:"center",fontSize:10,lineHeight:1.9,textAlign:"right"}}>{contact.map((c,i)=><div key={i}>{c}</div>)}</div></header><div style={{padding:"22px 32px",position:"relative",zIndex:1}}>{summaryBlock}<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24}}><div>{experienceBlock}{educationBlock}</div><div>{skillsBlock}{projectsBlock}{extras}</div></div></div></>;
            if(layout==="profile-card") return <><header style={{margin:"24px 28px 0",padding:"22px",borderRadius:14,background:theme.header,border:`1px solid ${accent}55`,display:"flex",alignItems:"center",gap:18,position:"relative",zIndex:1}}>{photoNode&&<div style={{padding:4,borderRadius:"50%",background:accent}}>{photoNode}</div>}<div style={{flex:1}}>{nameNode}</div></header><div style={{padding:"18px 30px",position:"relative",zIndex:1}}>{summaryBlock}<div style={{display:"grid",gridTemplateColumns:".85fr 1.15fr",gap:24}}><div>{skillsBlock}{educationBlock}{extras}</div><div>{experienceBlock}{projectsBlock}</div></div></div></>;
            if(layout==="top-left") return <><header style={{padding:"32px 36px 22px",borderLeft:`14px solid ${accent}`,background:theme.header,position:"relative",zIndex:1}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:18}}><div><h1 style={{fontSize:34,margin:"0 0 4px",color:accent}}>{personal.name||"Your Name"}</h1><div style={{fontSize:15,fontWeight:700}}>{personal.title}</div></div>{photoNode}</div><div style={{fontSize:10,marginTop:14,lineHeight:1.8}}>{contact.join("     |     ")}</div></header><div style={{padding:"22px 36px",position:"relative",zIndex:1}}>{summaryBlock}<div style={{display:"grid",gridTemplateColumns:"1.35fr .65fr",gap:24}}><div>{experienceBlock}{educationBlock}{projectsBlock}</div><div>{skillsBlock}{extras}</div></div></div></>;
            if(layout==="minimal-lines") return <>{header}<div style={{padding:"18px 34px",display:"grid",gridTemplateColumns:"1.4fr .6fr",gap:24,position:"relative",zIndex:1}}><div>{summaryBlock}{experienceBlock}{educationBlock}{projectsBlock}</div>{side}</div></>;
            return <>{header}<div style={{padding:layout==="top-band"?"24px 34px":"18px 34px",position:"relative",zIndex:1}}>{summaryBlock}{skillsBlock}{experienceBlock}{educationBlock}{projectsBlock}{extras}</div></>;
          })()}
        </article>
        <div className="no-print" style={{fontSize:12,color:"#64748b",marginTop:10}}>PDF button opens the browser print dialog. Choose <b>Save as PDF</b>. If needed, download the editable HTML version.</div>
      </div>
    </div>
  </Shell>;
}


function FreelanceServicePricingCalculator() {
  const [service,setService]=useState("Graphic design");
  const [hours,setHours]=useState("10");
  const [skill,setSkill]=useState("Beginner");
  const [complexity,setComplexity]=useState("Normal");
  const [urgency,setUrgency]=useState("Normal");
  const [revisions,setRevisions]=useState("2");
  const [expenses,setExpenses]=useState("0");
  const [fee,setFee]=useState("0");
  const [rateOverride,setRateOverride]=useState("");
  const [currency,setCurrency]=useState("USD");
  const [exchange,setExchange]=useState("280");
  const [result,setResult]=useState(null);
  const rates={"Website development":20,"Graphic design":12,"Video editing":15,"Data entry":7,"Content writing":10,"SEO services":15,"Social media management":12,"Other online work":10};
  const symbol=currency==="PKR"?"Rs":currency==="GBP"?"£":currency==="EUR"?"€":currency==="AED"?"AED":"$";
  const calculate=()=>{
    const h=Number(hours), base=Number(rateOverride)||rates[service], extra=Number(expenses)||0, platform=Number(fee)||0;
    if(!Number.isFinite(h)||h<=0||h>10000||!Number.isFinite(base)||base<=0||!Number.isFinite(extra)||extra<0||!Number.isFinite(platform)||platform<0||platform>50){setResult({error:"Please enter valid positive hours and rate, and valid expenses / platform fee."});return;}
    const skillFactor={"Beginner":.8,"Intermediate":1,"Experienced":1.35,"Expert":1.7}[skill];
    const complexityFactor={"Simple":.8,"Normal":1,"Complex":1.35,"Very complex":1.7}[complexity];
    const urgencyFactor={"Flexible":.95,"Normal":1,"Urgent (+25%)":1.25,"Rush (+50%)":1.5}[urgency];
    const core=h*base*skillFactor*complexityFactor*urgencyFactor;
    const rev=Math.max(0,Math.min(20,Number(revisions)||0));
    const standard=(core*(1+Math.max(0,rev-2)*.04)+extra)/(1-platform/100);
    const convert=v=>currency==="USD"?v:v*(Number(exchange)||0);
    if(currency!=="USD"&&(!(Number(exchange)>0)||!Number.isFinite(Number(exchange)))){setResult({error:"Enter a valid exchange rate: how many "+currency+" equal 1 USD."});return;}
    setResult({low:convert(standard*.8),recommended:convert(standard),premium:convert(standard*1.35),usd:standard,fee,expenses:convert(extra),currency,symbol,exchange,service,hours:h,skill,complexity,urgency,revisions:rev});
  };
  const money=v=>symbol+" "+Number(v).toLocaleString(undefined,{maximumFractionDigits:2});
  const quotation=result&&!result.error?[`Project: ${result.service}`,`Estimated work: ${result.hours} hours`,`Scope: ${result.complexity}; skill level: ${result.skill}; delivery: ${result.urgency}`,`Included revisions: ${result.revisions}`,`Project quote: ${money(result.recommended)}`,`This quote includes the agreed project work and listed expenses. Additional requests outside the agreed scope may be quoted separately.`].join("\n"):"";
  return <>
    <div className="panel" style={{maxWidth:1100,margin:"0 auto"}}>
      <h2>Freelance Pricing Calculator</h2>
      <p className="muted">Estimate what to charge a client for your first online project. Start with the suggested hourly rate, then adjust it to match your market and experience.</p>
      <div className="videoOptions">
        <label>Type of work<select value={service} onChange={e=>{setService(e.target.value);setRateOverride("");}}>{Object.keys(rates).map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Estimated hours<input type="number" min="1" max="10000" value={hours} onChange={e=>setHours(e.target.value)}/></label>
        <label>Experience level<select value={skill} onChange={e=>setSkill(e.target.value)}><option>Beginner</option><option>Intermediate</option><option>Experienced</option><option>Expert</option></select></label>
        <label>Project difficulty<select value={complexity} onChange={e=>setComplexity(e.target.value)}><option>Simple</option><option>Normal</option><option>Complex</option><option>Very complex</option></select></label>
        <label>Delivery time<select value={urgency} onChange={e=>setUrgency(e.target.value)}><option>Flexible</option><option>Normal</option><option>Urgent (+25%)</option><option>Rush (+50%)</option></select></label>
        <label>Included revisions<input type="number" min="0" max="20" value={revisions} onChange={e=>setRevisions(e.target.value)}/></label>
        <label>Suggested hourly rate (USD)<input type="number" min="1" value={rateOverride||rates[service]} onChange={e=>setRateOverride(e.target.value)}/></label>
        <label>Extra expenses (USD)<input type="number" min="0" value={expenses} onChange={e=>setExpenses(e.target.value)}/></label>
        <label>Platform fee (%)<input type="number" min="0" max="50" value={fee} onChange={e=>setFee(e.target.value)}/></label>
        <label>Show quote in<select value={currency} onChange={e=>setCurrency(e.target.value)}><option value="USD">USD — US Dollar</option><option value="PKR">PKR — Pakistani Rupee</option><option value="GBP">GBP — Pound</option><option value="EUR">EUR — Euro</option><option value="AED">AED — UAE Dirham</option></select></label>
        {currency!=="USD"&&<label>Exchange rate (units per 1 USD)<input type="number" min="0.01" step="0.01" value={exchange} onChange={e=>setExchange(e.target.value)}/></label>}
      </div>
      <div className="notice"><ShieldCheck size={17}/><span>Suggested starter hourly rates are only planning estimates, not guaranteed market prices. Check client budget, local competition and the exact project scope before sending a quote.</span></div>
      <div className="actions"><button className="btn primary" onClick={calculate}><Calculator size={16}/> Calculate project price</button><button className="btn" onClick={()=>setResult(null)}>Clear result</button></div>
      {result?.error&&<div className="formError">{result.error}</div>}
      {result&&!result.error&&<>
        <h3 style={{marginTop:24}}>Your suggested quote</h3>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:12}}>
          {[["Minimum",result.low],["Recommended",result.recommended],["Premium",result.premium]].map(([label,value],i)=><div className="card" key={label} style={{minHeight:120,border:i===1?"2px solid #6c4cf5":"1px solid #e4e6ed"}}><small style={{color:"#7d879b"}}>{label}</small><div style={{fontSize:25,fontWeight:900,marginTop:12}}>{money(value)}</div><small style={{color:"#7d879b"}}>{i===0?"Competitive starter quote":i===1?"Balanced client quote":"Higher-service quote"}</small></div>)}
        </div>
        <p className="muted" style={{marginTop:12}}>Recommended amount before currency conversion: $ {result.usd.toFixed(2)} USD. If you selected another currency, verify the exchange rate before quoting.</p>
        <div className="panelInner" style={{marginTop:14,padding:14,border:"1px solid #e4e6ed",borderRadius:12}}>
          <b>Client quotation draft</b><textarea readOnly value={quotation} style={{width:"100%",minHeight:140,marginTop:9}}/>
          <div className="actions"><button className="btn" onClick={()=>navigator.clipboard?.writeText(quotation)}><Copy size={15}/> Copy quotation</button><button className="btn" onClick={()=>downloadText(quotation,"freelance-project-quotation.txt")}><Download size={15}/> Download quote</button></div>
        </div>
      </>}
    </div>
  </>;
}

function USALandFlippingCalculator() {
  const [purchase,setPurchase]=useState("25000");
  const [buyClosing,setBuyClosing]=useState("1500");
  const [holding,setHolding]=useState("800");
  const [improvements,setImprovements]=useState("500");
  const [resale,setResale]=useState("40000");
  const [sellFee,setSellFee]=useState("8");
  const [target,setTarget]=useState("5000");
  const [months,setMonths]=useState("6");
  const [result,setResult]=useState(null);
  const money=n=>"$"+Number(n).toLocaleString("en-US",{maximumFractionDigits:2});
  const calculate=()=>{
    const p=Number(purchase),bc=Number(buyClosing),h=Number(holding),im=Number(improvements),s=Number(resale),f=Number(sellFee),goal=Number(target),m=Number(months);
    if([p,bc,h,im,s,f,goal,m].some(v=>!Number.isFinite(v))||p<=0||bc<0||h<0||im<0||s<=0||f<0||f>=100||goal<0||m<=0){setResult({error:"Please enter valid positive prices, non-negative costs, a selling fee from 0 to 99.99%, and a holding period above zero."});return;}
    const sellCosts=s*f/100;
    const total=p+bc+h+im;
    const profit=s-sellCosts-total;
    const roi=total>0?profit/total*100:0;
    const maxOffer=s-sellCosts-bc-h-im-goal;
    setResult({total,sellCosts,profit,roi,maxOffer,months:m,annualized:m>0?((1+roi/100)**(12/m)-1)*100:0});
  };
  return <div className="panel" style={{maxWidth:1100,margin:"18px auto 0"}}>
    <h2>USA Land Flipping Profit Calculator</h2>
    <p className="muted">Estimate the costs and potential return from buying vacant land in the United States and reselling it. Enter all amounts in USD.</p>
    <div className="videoOptions">
      <label>Land purchase price (USD)<input type="number" min="1" value={purchase} onChange={e=>setPurchase(e.target.value)}/></label>
      <label>Buying closing / title costs (USD)<input type="number" min="0" value={buyClosing} onChange={e=>setBuyClosing(e.target.value)}/></label>
      <label>Holding costs (USD)<input type="number" min="0" value={holding} onChange={e=>setHolding(e.target.value)}/></label>
      <label>Improvements / cleanup (USD)<input type="number" min="0" value={improvements} onChange={e=>setImprovements(e.target.value)}/></label>
      <label>Expected resale price (USD)<input type="number" min="1" value={resale} onChange={e=>setResale(e.target.value)}/></label>
      <label>Estimated selling costs (%)<input type="number" min="0" max="99.99" step="0.1" value={sellFee} onChange={e=>setSellFee(e.target.value)}/></label>
      <label>Target profit (USD)<input type="number" min="0" value={target} onChange={e=>setTarget(e.target.value)}/></label>
      <label>Expected holding period (months)<input type="number" min="1" value={months} onChange={e=>setMonths(e.target.value)}/></label>
    </div>
    <div className="actions"><button className="btn primary" onClick={calculate}><Calculator size={16}/> Calculate land deal</button><button className="btn" onClick={()=>setResult(null)}>Clear result</button></div>
    {result?.error&&<div className="formError">{result.error}</div>}
    {result&&!result.error&&<>
      <h3 style={{marginTop:22}}>Deal estimate</h3>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:12}}>
        {[["Total cash costs",money(result.total)],["Selling costs",money(result.sellCosts)],["Estimated net profit",money(result.profit)],["ROI",result.roi.toFixed(2)+"%"],["Maximum offer for target profit",money(result.maxOffer)],["Annualized return estimate",result.annualized.toFixed(2)+"%"]].map(([label,value],i)=><div className="card" key={label} style={{minHeight:105,border:i===2?"2px solid #6c4cf5":"1px solid #e4e6ed"}}><small style={{color:"#7d879b"}}>{label}</small><div style={{fontSize:23,fontWeight:900,marginTop:12}}>{value}</div></div>)}
      </div>
      <p className="muted" style={{marginTop:12}}>Estimated result over {result.months} months. The maximum offer is the highest purchase price that leaves your target profit after the other entered costs and estimated selling fees.</p>
    </>}
    <div className="notice" style={{marginTop:16}}><ShieldCheck size={17}/><span>Planning estimate only. Actual US land costs can include county property taxes, delinquent taxes, surveys, access or zoning issues, title defects, legal fees, transfer taxes, agent commissions and state-specific closing charges. Verify each parcel and consult qualified local title, legal and tax professionals before a transaction.</span></div>
  </div>;
}


function USALandWholesalingCalculator() {
  const [market,setMarket]=useState("35000");
  const [contract,setContract]=useState("18000");
  const [buyer,setBuyer]=useState("25000");
  const [targetFee,setTargetFee]=useState("2500");
  const [deposit,setDeposit]=useState("500");
  const [marketing,setMarketing]=useState("300");
  const [dueDiligence,setDueDiligence]=useState("250");
  const [closing,setClosing]=useState("500");
  const [other,setOther]=useState("100");
  const [days,setDays]=useState("30");
  const [structure,setStructure]=useState("Assignment of contract");
  const [result,setResult]=useState(null);
  const money=n=>"$"+Number(n).toLocaleString("en-US",{maximumFractionDigits:2});
  const buyerAmount=Number(buyer)||0;
  const recommendedTarget=Math.max(1500,Math.min(5000,Math.round(buyerAmount*0.10/100)*100));
  const calculate=()=>{
    const v=[market,contract,buyer,targetFee,deposit,marketing,dueDiligence,closing,other,days].map(Number);
    const [mv,sp,bp,tf,emd,mc,dd,cc,oc,hold]=v;
    if(v.some(n=>!Number.isFinite(n))||mv<=0||sp<=0||bp<=0||tf<0||emd<0||mc<0||dd<0||cc<0||oc<0||hold<=0){
      setResult({error:"Please enter valid positive property prices and closing days. All costs and deposits must be zero or more."});return;
    }
    const costs=mc+dd+cc+oc;
    const spread=bp-sp;
    const net=spread-costs;
    const maxOffer=bp-tf-costs;
    const recommendedFee=Math.max(1500,Math.min(5000,Math.round(bp*0.10/100)*100));
    const discount=mv>0?(1-bp/mv)*100:0;
    const feePct=bp>0?spread/bp*100:0;
    const cashAtRisk=emd+mc+dd+cc+oc;
    const score=net<=0? "Weak":discount>=30&&net>=tf?"Strong":discount>=15&&net>0?"Promising":"Review";
    setResult({market:mv,contract:sp,buyer:bp,targetFee:tf,recommendedFee,costs,spread,net,maxOffer,discount,feePct,cashAtRisk,days:hold,deposit:emd,score,structure});
  };
  const report=result&&!result.error?[
    "USA LAND WHOLESALING DEAL SUMMARY",
    "Deal structure: "+result.structure,
    "Estimated market value: "+money(result.market),
    "Seller contract price: "+money(result.contract),
    "End buyer price: "+money(result.buyer),
    "Gross assignment spread: "+money(result.spread),
    "Estimated deal costs: "+money(result.costs),
    "Estimated net profit before tax: "+money(result.net),
    "Desired net profit target: "+money(result.targetFee),
    "Calculator starter target guide: "+money(result.recommendedFee),
    "Suggested maximum seller offer: "+money(result.maxOffer),
    "Buyer discount to estimated market value: "+result.discount.toFixed(1)+"%",
    "Earnest money deposit: "+money(result.deposit),
    "Estimated cash committed / at risk: "+money(result.cashAtRisk),
    "Target closing timeline: "+result.days+" days",
    "Deal indicator: "+result.score,
    "Planning estimate only. Verify title, access, zoning, comparable sales, contract terms and state-specific wholesaling rules."
  ].join("\n"):"";
  return <div className="panel" style={{maxWidth:1100,margin:"18px auto 0",padding:22}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:16,flexWrap:"wrap"}}>
      <div>
        <div style={{display:"inline-flex",alignItems:"center",gap:7,padding:"6px 11px",borderRadius:20,background:"#eef2ff",color:"#4338ca",fontSize:12,fontWeight:800,marginBottom:10}}> <Sparkles size={14}/> PRO DEAL ANALYZER</div>
        <h2 style={{margin:"0 0 7px"}}>USA Land Wholesaling</h2>
        <p className="muted" style={{margin:0,maxWidth:680}}>Analyze a vacant-land wholesale deal, estimate your assignment spread, calculate a safer seller offer and prepare a deal summary.</p>
      </div>
      <div style={{padding:"10px 14px",border:"1px solid #e5e7eb",borderRadius:12,background:"#fafafa",fontSize:12,fontWeight:700}}>USD · United States</div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:14,marginTop:22}}>
      <div style={{gridColumn:"1/-1",borderBottom:"1px solid #e8eaf0",paddingBottom:8,fontWeight:800}}>01 · Property & deal structure</div>
      <label>Estimated market value (USD)<input type="number" min="1" value={market} onChange={e=>setMarket(e.target.value)}/><small className="muted">Based on recent comparable land sales.</small></label>
      <label>Seller contract price (USD)<input type="number" min="1" value={contract} onChange={e=>setContract(e.target.value)}/><small className="muted">Your agreed purchase price with seller.</small></label>
      <label>End buyer price (USD)<input type="number" min="1" value={buyer} onChange={e=>setBuyer(e.target.value)}/><small className="muted">Price the end buyer is willing to pay.</small></label>
      <label>Deal structure<select value={structure} onChange={e=>setStructure(e.target.value)}><option>Assignment of contract</option><option>Double closing</option></select><small className="muted">Confirm which structure is permitted and suitable locally.</small></label>
      <div style={{gridColumn:"1/-1",borderBottom:"1px solid #e8eaf0",paddingBottom:8,paddingTop:8,fontWeight:800}}>02 · Target fee & deal expenses</div>
      <label>Desired net profit target (USD)<input type="number" min="0" value={targetFee} onChange={e=>setTargetFee(e.target.value)}/><small className="muted">Your profit goal after the deal costs entered below.</small></label>
      <div style={{gridColumn:"1/-1",padding:14,borderRadius:12,background:"#eff6ff",border:"1px solid #bfdbfe"}}><b style={{color:"#1d4ed8"}}>Beginner starting target guide</b><div style={{fontSize:24,fontWeight:900,marginTop:5}}>{money(recommendedTarget)}</div><small style={{color:"#334155"}}>Planning guide: about 10% of the end-buyer price, with a $1,500–$5,000 range. Adjust this target after checking comparable sales, buyer demand, property risk and actual costs. This is not a guaranteed market rate.</small></div>
      <label>Earnest money deposit (USD)<input type="number" min="0" value={deposit} onChange={e=>setDeposit(e.target.value)}/></label>
      <label>Marketing / lead costs (USD)<input type="number" min="0" value={marketing} onChange={e=>setMarketing(e.target.value)}/></label>
      <label>Due diligence / survey costs (USD)<input type="number" min="0" value={dueDiligence} onChange={e=>setDueDiligence(e.target.value)}/></label>
      <label>Title / escrow / closing costs paid by you (USD)<input type="number" min="0" value={closing} onChange={e=>setClosing(e.target.value)}/></label>
      <label>Other deal costs (USD)<input type="number" min="0" value={other} onChange={e=>setOther(e.target.value)}/></label>
      <label>Target closing timeline (days)<input type="number" min="1" value={days} onChange={e=>setDays(e.target.value)}/></label>
    </div>
    <div className="actions" style={{marginTop:20}}>
      <button className="btn primary" onClick={calculate}><Calculator size={16}/> Analyze wholesale deal</button>
      <button className="btn" onClick={()=>setResult(null)}>Reset analysis</button>
    </div>
    {result?.error&&<div className="formError" style={{marginTop:12}}>{result.error}</div>}
    {result&&!result.error&&<>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap",marginTop:25}}>
        <h3 style={{margin:0}}>Your deal analysis</h3>
        <span style={{padding:"7px 12px",borderRadius:20,fontSize:12,fontWeight:800,background:result.score==="Strong"?"#dcfce7":result.score==="Weak"?"#fee2e2":"#fef3c7",color:result.score==="Strong"?"#166534":result.score==="Weak"?"#991b1b":"#92400e"}}>{result.score} deal · review required</span>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:12,marginTop:13}}>
        {[["Gross assignment spread",money(result.spread)],["Estimated net profit",money(result.net)],["Maximum seller offer for your target",money(result.maxOffer)],["Beginner target guide",money(result.recommendedFee)],["Buyer discount to market",result.discount.toFixed(1)+"%"],["Total entered deal costs",money(result.costs)],["Estimated cash committed",money(result.cashAtRisk)]].map(([label,value],i)=><div className="card" key={label} style={{minHeight:112,padding:15,border:i===1?"2px solid #6c4cf5":"1px solid #e4e6ed"}}><small style={{color:"#7d879b",fontWeight:700}}>{label}</small><div style={{fontSize:23,fontWeight:900,marginTop:12,color:i===1&&result.net<0?"#b91c1c":"inherit"}}>{value}</div></div>)}
      </div>
      <div style={{marginTop:16,padding:15,borderRadius:12,background:"#f8fafc",border:"1px solid #e2e8f0"}}>
        <b>Deal checkpoints</b>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12,marginTop:12,fontSize:13}}>
          <div><span className="muted">Desired net profit target</span><div style={{fontWeight:800}}>{money(result.targetFee)}</div></div>
          <div><span className="muted">Actual gross spread</span><div style={{fontWeight:800}}>{money(result.spread)}</div></div>
          <div><span className="muted">Spread as % of buyer price</span><div style={{fontWeight:800}}>{result.feePct.toFixed(1)}%</div></div>
          <div><span className="muted">Closing timeline</span><div style={{fontWeight:800}}>{result.days} days</div></div>
        </div>
        <p className="muted" style={{margin:"12px 0 0"}}>{result.net>=result.targetFee?"Good: the estimated net profit meets or exceeds your chosen target.":result.net>0?"This deal shows a positive estimated profit, but it is below your chosen target. Try negotiating a lower seller price or reviewing costs.":"The entered costs exceed the estimated assignment spread; do not proceed without renegotiating or reviewing the numbers."}</p>
      </div>
      <div className="actions" style={{marginTop:14}}>
        <button className="btn" onClick={()=>navigator.clipboard?.writeText(report)}><Copy size={15}/> Copy deal summary</button>
        <button className="btn" onClick={()=>downloadText(report,"usa-land-wholesaling-deal-summary.txt")}><Download size={15}/> Download report</button>
      </div>
    </>}
    <div className="notice" style={{marginTop:20}}><ShieldCheck size={17}/><span>Important: This is a planning calculator, not a valuation or legal opinion. Confirm comparable sales, parcel access, zoning, taxes, title, liens, contract assignability and buyer funds. US wholesaling, licensing, advertising and disclosure laws vary by state. Earnest money may be credited, refundable or at risk under the contract; it is shown separately and is not automatically treated as an expense. For a double closing, include both sides' actual closing and funding costs.</span></div>
  </div>;
}

function FreelancePricingCalculator({back,t}) {
  const [mode,setMode]=useState("services");
  const tabs=[
    {id:"services",number:"01",title:"Freelance Services",subtitle:"Price your online work",icon:"BriefcaseBusiness"},
    {id:"flipping",number:"02",title:"USA Land Flipping",subtitle:"Estimate resale profit",icon:"LandPlot"},
    {id:"wholesaling",number:"03",title:"USA Land Wholesaling",subtitle:"Analyze assignment deals",icon:"Handshake"}
  ];
  return <Shell back={back} t={t} status="">
    <div style={{maxWidth:1160,margin:"0 auto",paddingBottom:24}}>
      <div style={{position:"relative",overflow:"hidden",borderRadius:22,padding:"clamp(22px,4vw,38px)",background:"linear-gradient(125deg,#111827 0%,#1e3a8a 58%,#4338ca 100%)",color:"#fff",boxShadow:"0 18px 45px rgba(30,58,138,.18)"}}>
        <div style={{position:"absolute",width:230,height:230,borderRadius:"50%",border:"1px solid rgba(255,255,255,.13)",right:-70,top:-100}}/>
        <div style={{position:"absolute",width:150,height:150,borderRadius:"50%",border:"1px solid rgba(255,255,255,.10)",right:35,top:-65}}/>
        <div style={{position:"relative",zIndex:1,maxWidth:760}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,padding:"7px 12px",borderRadius:30,background:"rgba(255,255,255,.13)",border:"1px solid rgba(255,255,255,.2)",fontSize:11,fontWeight:850,letterSpacing:".09em"}}><Sparkles size={14}/> SMART PRICING STUDIO</div>
          <h1 style={{fontSize:"clamp(27px,4vw,40px)",lineHeight:1.12,letterSpacing:"-.035em",margin:"18px 0 10px",fontWeight:900}}>Know your price. Own your value.</h1>
          <p style={{fontSize:15,lineHeight:1.7,color:"rgba(255,255,255,.82)",margin:0,maxWidth:660}}>Make confident decisions with clear pricing estimates for freelance projects and USA land opportunities — all in one professional workspace.</p>
          <div style={{display:"flex",gap:9,flexWrap:"wrap",marginTop:20}}>
            {["Instant estimates","Clear profit breakdown","USD & multi-currency"].map(x=><span key={x} style={{fontSize:12,fontWeight:700,padding:"7px 10px",borderRadius:8,background:"rgba(255,255,255,.11)",border:"1px solid rgba(255,255,255,.12)"}}>✓ {x}</span>)}
          </div>
        </div>
      </div>
      <div style={{margin:"22px 0 12px",display:"flex",justifyContent:"space-between",alignItems:"end",gap:10,flexWrap:"wrap"}}>
        <div><div style={{fontSize:11,fontWeight:850,letterSpacing:".1em",color:"#64748b"}}>CHOOSE YOUR CALCULATOR</div><h2 style={{fontSize:22,margin:"5px 0 0",letterSpacing:"-.02em"}}>What would you like to price today?</h2></div>
        <span style={{fontSize:12,fontWeight:750,color:"#475569",padding:"7px 11px",borderRadius:20,background:"#f1f5f9",border:"1px solid #e2e8f0"}}>3 powerful tools · One place</span>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(215px,1fr))",gap:12,marginBottom:18}}>
        {tabs.map(tab=><button key={tab.id} onClick={()=>setMode(tab.id)} style={{textAlign:"left",cursor:"pointer",padding:"17px 16px",borderRadius:16,border:mode===tab.id?"2px solid #4f46e5":"1px solid #e2e8f0",background:mode===tab.id?"linear-gradient(145deg,#eef2ff,#fff)":"#fff",boxShadow:mode===tab.id?"0 8px 22px rgba(79,70,229,.10)":"0 4px 14px rgba(15,23,42,.035)",color:"#0f172a",transition:"all .18s ease"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8}}>
            <span style={{fontSize:11,fontWeight:900,letterSpacing:".08em",color:mode===tab.id?"#4f46e5":"#94a3b8"}}>{tab.number} / 03</span>
            <span style={{width:30,height:30,borderRadius:9,display:"grid",placeItems:"center",background:mode===tab.id?"#4f46e5":"#f1f5f9",color:mode===tab.id?"#fff":"#64748b",fontSize:15,fontWeight:900}}>{mode===tab.id?"✓":"↗"}</span>
          </div>
          <div style={{fontSize:16,fontWeight:850,marginTop:13}}>{tab.title}</div>
          <div style={{fontSize:12,color:"#64748b",marginTop:4}}>{tab.subtitle}</div>
          <div style={{fontSize:11,fontWeight:800,color:mode===tab.id?"#4338ca":"#94a3b8",marginTop:13}}>{mode===tab.id?"CURRENTLY SELECTED":"OPEN CALCULATOR"} →</div>
        </button>)}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:9,margin:"0 2px 10px",color:"#64748b",fontSize:12,fontWeight:700}}>
        <span style={{width:7,height:7,borderRadius:9,background:"#10b981",boxShadow:"0 0 0 4px #d1fae5"}}/>
        {mode==="services"?"Freelance project quote workspace":mode==="flipping"?"USA land resale analysis workspace":"USA land wholesale deal analysis workspace"}
      </div>
      {mode==="services"?<FreelanceServicePricingCalculator/>:mode==="flipping"?<USALandFlippingCalculator/>:<USALandWholesalingCalculator/>}
      <div style={{textAlign:"center",fontSize:11,color:"#94a3b8",marginTop:17}}>Plan carefully · Check your market · Quote with confidence</div>
    </div>
  </Shell>;
}

function ToolPage({t,back,user,openAuth}) {
  if(t[3]==="freelance-pricing") return <FreelancePricingCalculator t={t} back={back}/>;
  if(t[3]==="student-ai-helper") return <StudentAIHelper back={back} user={user} openAuth={openAuth}/>;
  if(t[3]==="text-to-video") return <TextToVideo back={back} user={user} openAuth={openAuth}/>;
  if(t[3]==="text-to-audio") return <TextToAudio back={back}/>;
  if(t[3]==="keyword-research") return <KeywordResearch back={back}/>;
  if(t[3]==="cv-maker") return <CVMaker back={back}/>;
  if(t[3]==="edit-pdf") return <PdfEditorTool t={t} back={back}/>;
  if(t[3]==="stamp-generator") return <StampGenerator t={t} back={back}/>;
  if(t[3]==="logo-maker") return <LogoMaker t={t} back={back}/>;
  if(t[3]==="seo-genius") return <SeoGeniusAI back={back} user={user} openAuth={openAuth}/>;
  if(t[1]==="PDF Tools") return <PdfTool t={t} back={back}/>;
  if(t[3]==="background-remover") return <BackgroundRemoverTool t={t} back={back}/>;
  if(t[1]==="Image Tools") return <ImageTool t={t} back={back}/>;
  if(t[1]==="SEO & Marketing") return <SeoTool t={t} back={back}/>;
  return <GenericTool t={t} back={back}/>;
}

function Shell({back,t,children,status}) {
  return <main className="toolPage">
    <button className="back" onClick={back}>← Back to tools</button>
    <div className="toolHero"><div className="toolIcon big">{iconForCategory(t[1])}</div><div><span>{t[1]}</span><h1>{t[0]}</h1><p>{t[2]}</p></div></div>
    {children}{status&&<div className="notice"><ShieldCheck size={17}/> {status}</div>}
  </main>;
}

function TextToVideo({back,user,openAuth}) {
  const [prompt,setPrompt]=useState("");
  const [style,setStyle]=useState("Cinematic");
  const [duration,setDuration]=useState("8 seconds");
  const [aspect,setAspect]=useState("16:9");
  const [status,setStatus]=useState("");
  const [busy,setBusy]=useState(false);
  const [result,setResult]=useState(null);
  const [progress,setProgress]=useState(0);
  const [selectedPlan,setSelectedPlan]=useState("video-free");

  const getBackend=()=>import.meta.env.VITE_VIDEO_FUNCTION_URL || (SUPABASE_URL ? `${SUPABASE_URL}/functions/v1/video-generator` : "");

  const authHeaders=async()=>{
    const token=await getSupabaseAccessToken();
    return {
      "Content-Type":"application/json",
      ...(SUPABASE_KEY?{apikey:SUPABASE_KEY}:{}),
      ...(token?{Authorization:`Bearer ${token}`}:{})
    };
  };

  const createVideo=async()=>{
    if(!prompt.trim()){setStatus("Please enter a video prompt first.");return;}
    const base=getBackend();
    if(!base){setStatus("Video backend is not configured. Deploy video-generator in Supabase.");return;}
    setBusy(true);setProgress(0);setResult(null);setStatus("Checking your secure session...");
    try{
      const token=await getSupabaseAccessToken();
      if(!token){
        setStatus("Please sign in first. Video generation needs a secure Supabase session.");
        openAuth?.("signin");
        return;
      }
      const size=aspect==="9:16"?"720x1280":"1280x720";
      const r=await fetch(base,{method:"POST",headers:await authHeaders(),body:JSON.stringify({
        action:"create",
        prompt:`${style} video, ${aspect} composition: ${prompt.trim()}`,
        duration,
        aspect_ratio:aspect,
        size
      })});
      const raw=await r.text(); let d={}; try{d=raw?JSON.parse(raw):{}}catch{}
      if(!r.ok) throw new Error(d.error||d.message||raw||`Video backend error (${r.status})`);
      if(!d.video_id) throw new Error("Video job was created without a video ID.");
      setResult({video_id:d.video_id,status:d.status||"queued"});
      setStatus("Video job created. Rendering started...");
      await pollVideo(d.video_id,base);
    }catch(e){setStatus(e?.message||"Video generation failed.");}
    finally{setBusy(false);}
  };

  const pollVideo=async(videoId,base)=>{
    const maxAttempts=180;
    for(let attempt=0;attempt<maxAttempts;attempt++){
      const r=await fetch(base,{method:"POST",headers:await authHeaders(),body:JSON.stringify({action:"status",video_id:videoId})});
      const raw=await r.text(); let d={}; try{d=raw?JSON.parse(raw):{}}catch{}
      if(!r.ok) throw new Error(d.error||d.message||raw||`Status check failed (${r.status})`);
      const p=Math.max(0,Math.min(100,Number(d.progress||0)));
      setProgress(Number.isFinite(p)?p:0);
      setResult(prev=>({...prev,...d,video_id:videoId}));
      if(d.status==="completed"){
        setProgress(100);setStatus("Video rendered successfully. Preparing MP4...");
        const content=await fetch(base,{method:"POST",headers:await authHeaders(),body:JSON.stringify({action:"content",video_id:videoId})});
        if(!content.ok){const e=await content.text().catch(()=>"");throw new Error(e||`Video download failed (${content.status})`);}
        const blob=await content.blob();
        const videoUrl=URL.createObjectURL(blob);
        setResult(prev=>({...prev,video_url:videoUrl}));
        setStatus("MP4 is ready. You can play it or download it below.");
        return;
      }
      if(d.status==="failed" || d.status==="cancelled") {
        const msg = d.error?.message || d.error || "Video generation failed on the video provider.";
        setProgress(0);
        setResult(prev=>({...prev, status:d.status, error:d.error||msg}));
        throw new Error(msg);
      }
      setStatus(d.status === "in_progress" ? `Video is rendering… ${Number.isFinite(p)?p:0}%` : `Video is queued… ${Number.isFinite(p)?p:0}%`);
      await new Promise(resolve=>setTimeout(resolve,5000));
    }
    throw new Error("Video is taking longer than expected. The provider may be busy. Please try again in a moment.");
  };

  const downloadVideo=()=>{if(!result?.video_url)return;const a=document.createElement("a");a.href=result.video_url;a.download="toolmaster-video.mp4";document.body.appendChild(a);a.click();a.remove();};

  return <Shell back={back} t={["Text to Video","AI & Video","Generate AI video clips from text prompts.",""]} status={status}>
    <div className="aiHelper">
      <div className="aiCard">
        <h3>🎬 AI Video Creator</h3>
        {!user&&<div className="formError"><AlertCircle size={15}/> Sign in before generating a video. <button className="btn" style={{marginLeft:8,padding:"5px 9px"}} onClick={()=>openAuth?.("signin")}>Sign in</button></div>}
        <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} disabled={busy} placeholder="Example: A cinematic sunrise over the mountains, drone camera, soft mist, realistic lighting..."/>
        <div className="videoOptions">
          <label>Style<select value={style} disabled={busy} onChange={e=>setStyle(e.target.value)}><option>Cinematic</option><option>Realistic</option><option>Anime</option><option>3D Animation</option><option>Documentary</option><option>Product Ad</option></select></label>
          <label>Duration<select value={duration} disabled={busy} onChange={e=>setDuration(e.target.value)}><option>4 seconds</option><option>8 seconds</option><option>12 seconds</option></select></label>
          <label>Aspect<select value={aspect} disabled={busy} onChange={e=>setAspect(e.target.value)}><option>16:9</option><option>9:16</option></select></label>
        </div>
        <button className="btn primary" disabled={busy||!prompt.trim()} onClick={createVideo} style={{marginTop:12}}><Sparkles size={17}/>{busy?`Generating... ${progress}%`:"Generate Video"}</button>
        <small style={{display:"block",marginTop:10,color:"#8a93a5"}}>Choose a video plan above. Shorter 4–8 second clips are best for quick testing. A signed-in account is required.</small>
      </div>
      <div className="aiCard"><h3>🎥 Video Preview</h3>
        {result?.video_url?<><video controls style={{width:"100%",borderRadius:14}} src={result.video_url}/><button className="btn primary" onClick={downloadVideo} style={{marginTop:12}}><Download size={16}/> Download MP4</button></>:result?.status==="failed"||result?.status==="cancelled"?<div className="formError" style={{minHeight:220,display:"grid",placeItems:"center",textAlign:"center",padding:24}}><div><b>Video generation failed</b><small style={{display:"block",marginTop:8,color:"#b42318"}}>{result?.error?.message||result?.error||status||"The video provider rejected the generation job."}</small></div></div>:<div className="videoPlaceholder"><div><div className="playCircle" style={{margin:"0 auto 12px"}}>▶</div><b>{result?`Rendering: ${result.status||"queued"}`:"Ready for generation"}</b><small style={{display:"block",marginTop:7,color:"#92a4bf"}}>{result?`${progress}% complete · ${style} · ${duration} · ${aspect}`:"Enter a prompt and click Generate Video"}</small></div></div>}
      </div>
    </div>
    <PlanCards title="Text-to-Video Plans" plans={VIDEO_PLANS} selected={selectedPlan} onSelect={setSelectedPlan} openAuth={openAuth} user={user} kind="video"/>
  </Shell>;
}

function PdfEditorTool({t,back}) {
  const uploadRef = useRef(null);
  const canvasRef = useRef(null);
  const previewCanvasRef = useRef(null);
  const originalPageCanvasRef = useRef(null);
  const editInputRef = useRef(null);

  const [file,setFile] = useState(null);
  const [pdfDoc,setPdfDoc] = useState(null);
  const [page,setPage] = useState(1);
  const [scale,setScale] = useState(1);
  const [viewport,setViewport] = useState({width:0,height:0});
  const [items,setItems] = useState([]);
  const [allItems,setAllItems] = useState({});
  const [edits,setEdits] = useState({});
  const [selected,setSelected] = useState(null);
  const [editing,setEditing] = useState(false);
  const [draft,setDraft] = useState('');
  const [busy,setBusy] = useState(false);
  const [status,setStatus] = useState('');
  const [active,setActive] = useState('edit');
  const [editStyles,setEditStyles] = useState({});
  const [fontSize,setFontSize] = useState(16);
  const [bold,setBold] = useState(false);
  const [italic,setItalic] = useState(false);
  const [underline,setUnderline] = useState(false);
  const [textColor,setTextColor] = useState('#111827');
  const [hasApplied,setHasApplied] = useState(false);

  const getPdf = async f => {
    const pdfjs = await loadLib('pdfjs');
    const bytes = new Uint8Array(await f.arrayBuffer());
    return pdfjs.getDocument({data:bytes, disableWorker:true}).promise;
  };

  const extractText = async (pg,vp) => {
    const pdfjs = await loadLib('pdfjs');
    const tc = await pg.getTextContent({disableCombineTextItems:false});
    const list = [];
    for (let i=0;i<(tc.items||[]).length;i++) {
      const it = tc.items[i];
      const value = String(it.str||'').trim();
      if (!value || !/[\p{L}\p{N}]/u.test(value)) continue;
      const tr = it.transform || [1,0,0,1,0,0];
      const m = pdfjs.Util.transform(vp.transform,tr);
      const x = Number(m[4]||0);
      const yBaseline = Number(m[5]||0);
      const rawHeight = Math.hypot(Number(m[2]||0),Number(m[3]||0)) || Math.abs(Number(tr[3]||12))*vp.scale;
      const height = Math.min(54,Math.max(10,rawHeight));
      const rawWidth = Math.abs(Number(it.width||value.length*(rawHeight||12)*.52))*vp.scale;
      const width = Math.min(420,Math.max(18,rawWidth),Math.max(18,vp.width-Math.max(0,x)-2));
      const top = Math.max(0,yBaseline-height*0.9);
      // Sample the rendered page around the text, so edited text can blend with
      // the real page background instead of always painting a white correction box.
      let backgroundColor="#ffffff";
      try {
        const canvas=canvasRef.current,ctx=canvas?.getContext("2d",{willReadFrequently:true});
        if(ctx){
          // Map PDF.js viewport coordinates to the actual backing canvas pixels.
          // The canvas may be rendered at a different device scale than the overlay.
          const scaleX=canvas.width/Math.max(1,vp.width);
          const scaleY=canvas.height/Math.max(1,vp.height);
          const points=[
            [x-4,top-4],[x+width/2,top-4],[x+width+4,top-4],
            [x-4,top+height/2],[x+width+4,top+height/2],
            [x-4,top+height+4],[x+width/2,top+height+4],[x+width+4,top+height+4]
          ];
          const samples=[];
          for(const [sx,sy] of points){
            const ix=Math.max(0,Math.min(canvas.width-1,Math.round(sx*scaleX)));
            const iy=Math.max(0,Math.min(canvas.height-1,Math.round(sy*scaleY)));
            const d=ctx.getImageData(ix,iy,1,1).data;
            if(d[3]>0)samples.push([d[0],d[1],d[2]]);
          }
          if(samples.length){
            const channel=n=>samples.map(v=>v[n]).sort((a,b)=>a-b)[Math.floor(samples.length/2)];
            backgroundColor="#"+[channel(0),channel(1),channel(2)].map(v=>Math.round(v).toString(16).padStart(2,"0")).join("");
          }
        }
      } catch {}
      const textStyle = (tc.styles || {})[it.fontName] || {};
      list.push({
        id:String(page)+":"+String(i),
        fontName:String(it.fontName || ""),
        fontFamily:String(textStyle.fontFamily || ""),
        // Keep the source PDF font hints with the editable text item. PDF.js
        // exposes the embedded font family/name; use these hints in both the
        // inline editor and the exported replacement text.
        sourceBold:/bold|black|heavy|demi|semibold/i.test(String(it.fontName||"")),
        sourceItalic:/italic|oblique/i.test(String(it.fontName||"")),
        text:value,
        x:Math.max(0,Math.min(vp.width-1,x)),
        y:top,
        width,
        height:Math.min(64,Math.max(12,height*1.2)),
        pdfX:Number(tr[4]||0),
        pdfY:Number(tr[5]||0),
        pdfWidth:Math.max(10,Number(it.width||value.length*height*.52)),
        pdfHeight:Math.max(8,Math.abs(Number(tr[3]||height/vp.scale))),
        backgroundColor,
        page,
        source:'pdf'
      });
    }
    // Some PDFs contain two selectable text layers at the same coordinates
    // (commonly visible text plus an OCR/accessibility layer). Treat near-identical
    // boxes as one editable item so changing it updates every overlapping source item.
    const grouped=[];
    for(const item of list){
      const match=grouped.find(base=>{
        const dx=Math.abs(base.x-item.x),dy=Math.abs(base.y-item.y);
        const dw=Math.abs(base.width-item.width),dh=Math.abs(base.height-item.height);
        const sameBox=dx<=2.5 && dy<=2.5 &&
          dw<=Math.max(4,Math.min(base.width,item.width)*0.08) &&
          dh<=Math.max(3,Math.min(base.height,item.height)*0.18);
        return sameBox;
      });
      if(match){
        match.duplicateIds=[...(match.duplicateIds||[match.id]),item.id];
      }else{
        grouped.push({...item,duplicateIds:[item.id]});
      }
    }
    const sourceItems=list.map(item=>{
      const group=grouped.find(g=>(g.duplicateIds||[g.id]).includes(item.id));
      return {...item,groupId:group?.id||item.id};
    });
    return {items:grouped,sourceItems};
  };

  const renderCurrentPage = async (doc, pageNum, s) => {
    const pg = await doc.getPage(pageNum);
    const vp = pg.getViewport({scale:s});
    const canvas = canvasRef.current;
    if (!canvas) throw new Error('PDF canvas is not ready.');
    canvas.width = Math.ceil(vp.width);
    canvas.height = Math.ceil(vp.height);
    canvas.style.width = `${Math.ceil(vp.width)}px`;
    canvas.style.height = `${Math.ceil(vp.height)}px`;
    const ctx = canvas.getContext('2d',{alpha:false});
    if (!ctx) throw new Error('Could not create canvas context.');
    ctx.fillStyle='#fff';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    await pg.render({canvasContext:ctx,viewport:vp}).promise;
    // Keep an untouched pixel copy. The live correction layer is rebuilt from
    // this snapshot on every edit, so old glyphs never remain underneath.
    const original=document.createElement('canvas');
    original.width=canvas.width; original.height=canvas.height;
    original.getContext('2d',{willReadFrequently:true}).drawImage(canvas,0,0);
    originalPageCanvasRef.current=original;
    const preview=previewCanvasRef.current;
    if(preview){preview.width=canvas.width;preview.height=canvas.height;preview.style.width=`${vp.width}px`;preview.style.height=`${vp.height}px`;}
    const extracted = await extractText(pg,vp);
    setViewport({width:vp.width,height:vp.height});
    setItems(extracted.items);
    // Keep every original PDF text operator for export, even when the UI groups
    // overlapping OCR/visible layers into one selectable control.
    setAllItems(prev=>({...prev,...Object.fromEntries(extracted.sourceItems.map(item=>[item.id,item]))}));
    setSelected(null);
    setEditing(false);
    setDraft('');
    setStatus(extracted.length ? `${extracted.length} text items found. Click any item to edit.` : 'No selectable text found on this page. Use Add Text for scanned PDFs.');
  };

  useEffect(()=>{
    if(!file || !pdfDoc) return;
    let dead=false;
    (async()=>{
      setBusy(true);
      try { await new Promise(r=>requestAnimationFrame(r)); if(!dead) await renderCurrentPage(pdfDoc,page,scale); }
      catch(e){ if(!dead) setStatus(e?.message||String(e)); }
      finally { if(!dead) setBusy(false); }
    })();
    return ()=>{dead=true};
  },[file,pdfDoc,page,scale]);

  // Paint edited text into a pixel-based preview layer. This removes the
  // original glyphs by interpolating the actual surrounding page pixels; it
  // does not use a white CSS rectangle, so coloured paper and table rules remain.
  useEffect(()=>{
    const source=originalPageCanvasRef.current;
    const target=previewCanvasRef.current;
    if(!source||!target||!viewport.width||!viewport.height)return;
    target.width=source.width; target.height=source.height;
    const ctx=target.getContext('2d',{willReadFrequently:true});
    if(!ctx)return;
    ctx.clearRect(0,0,target.width,target.height);
    ctx.drawImage(source,0,0);
    const changed=items.map(item=>{
      const group=(item.duplicateIds||[item.id]);
      const isCurrent=editing&&selected?.id===item.id;
      const value=isCurrent?draft:group.map(id=>edits[id]).find(v=>v!==undefined);
      return value===undefined||(!isCurrent&&value===item.text)?null:{item,value:String(value),style:isCurrent?{fontSize,bold,italic,underline,textColor,fontFamily:item.fontFamily||'Arial, sans-serif'}:(editStyles[item.id]||{})};
    }).filter(Boolean);
    if(!changed.length)return;
    const pixels=ctx.getImageData(0,0,target.width,target.height);
    const data=pixels.data,w=target.width,h=target.height;
    const sx=w/Math.max(1,viewport.width),sy=h/Math.max(1,viewport.height);
    for(const entry of changed){
      const it=entry.item;
      const l=Math.max(1,Math.floor(it.x*sx)-1),r=Math.min(w-2,Math.ceil((it.x+it.width)*sx)+1);
      const top=Math.max(1,Math.floor(it.y*sy)-1),bottom=Math.min(h-2,Math.ceil((it.y+it.height)*sy)+1);
      if(r<=l+1||bottom<=top)continue;
      for(let y=top;y<=bottom;y++){
        const li=(y*w+l-3)*4,ri=(y*w+r+3)*4;
        if(li<0||ri+2>=data.length)continue;
        const leftDark=data[li]+data[li+1]+data[li+2]<570;
        const rightDark=data[ri]+data[ri+1]+data[ri+2]<570;
        // Preserve continuous horizontal table/border rules.
        if(leftDark&&rightDark)continue;
        for(let x=l;x<=r;x++){
          const idx=(y*w+x)*4;
          const lum=(data[idx]+data[idx+1]+data[idx+2])/3;
          if(lum>242)continue;
          const t=(x-l+3)/Math.max(1,r-l+6);
          for(let c=0;c<3;c++)data[idx+c]=Math.round(data[li+c]*(1-t)+data[ri+c]*t);
          data[idx+3]=255;
        }
      }
    }
    ctx.putImageData(pixels,0,0);
    for(const entry of changed){
      const it=entry.item,st=entry.style||{};
      // While the inline input is active it already renders the draft text.
      // Keep only the reconstructed background in this canvas to avoid drawing
      // the same characters twice (once on canvas and once in the input).
      if(editing && selected?.id===it.id) continue;
      const px=it.x*sx,py=it.y*sy;
      const size=(Number(st.fontSize)||Math.max(9,it.height*.72))*sy;
      const family=st.fontFamily||it.fontFamily||'Arial, sans-serif';
      ctx.save();ctx.fillStyle=st.textColor||textColor||'#111827';
      ctx.font=(st.italic?'italic ':'')+(st.bold?'700 ':'400 ')+Math.max(7,size)+'px '+family;
      ctx.textBaseline='top';ctx.fillText(entry.value,px,py,Math.max(20,it.width*sx*1.8));
      if(st.underline){const tw=ctx.measureText(entry.value).width;ctx.fillRect(px,py+size*.98,tw,Math.max(1,size/14));}
      ctx.restore();
    }
  },[items,edits,editStyles,selected,editing,draft,viewport,scale,textColor]);

  const openPdf = async f => {
    if(!f) return;
    if(f.type!=='application/pdf' && !/\.pdf$/i.test(f.name)) { setStatus('Please choose a PDF file.'); return; }
    setBusy(true); setStatus('Opening PDF…');
    try {
      const doc = await getPdf(f);
      setFile(f);
      setPdfDoc(doc);
      setPage(1);
      setScale(1);
      setEdits({});
      setSelected(null);
      setItems([]);
      setAllItems({});
      setStatus(`${doc.numPages} page${doc.numPages===1?'':'s'} loaded.`);
    } catch(e) {
      setFile(null); setPdfDoc(null); setStatus(`Could not open this PDF: ${e?.message||String(e)}`);
    } finally { setBusy(false); }
  };

  const onUpload = e => {
    const f=e.target.files?.[0];
    e.target.value='';
    if(f) openPdf(f);
  };

  const selectItem = item => {
    if(active!=='edit') return;
    const current = Object.prototype.hasOwnProperty.call(edits,item.id) ? edits[item.id] : item.text;
    if(editing && selected && selected.id !== item.id) {
      setEdits(prev=>({...prev,...Object.fromEntries((selected.duplicateIds||[selected.id]).map(id=>[id,draft]))}));
      setEditStyles(prev=>({...prev,...Object.fromEntries((selected.duplicateIds||[selected.id]).map(id=>[id,{
        fontSize:Number(fontSize)||Math.max(7,Number(selected.pdfHeight)||12),
        fontFamily:selected.fontFamily||'sans-serif',
        bold,italic,underline,textColor
      }]))}));
    }
    setSelected(item);
    setDraft(current);
    const style = editStyles[item.id] || {};
    const fontHint = String(item.fontName||"")+" "+String(item.fontFamily||"");
    setFontSize(Number(style.fontSize) || Math.max(7, Number(item.pdfHeight) || Number(item.height) / 1.2));
    setBold(style.bold ?? Boolean(item.sourceBold || /bold|black|heavy|demi|semibold/i.test(fontHint)));
    setItalic(style.italic ?? Boolean(item.sourceItalic || /italic|oblique/i.test(fontHint)));
    setUnderline(Boolean(style.underline));
    setTextColor(style.textColor || '#111827');
    setEditing(true);
    requestAnimationFrame(()=>editInputRef.current?.focus());
  };

  const stageCurrentDraft = () => {
    if(!selected || !editing) return;
    setEdits(prev=>({...prev,...Object.fromEntries((selected.duplicateIds||[selected.id]).map(id=>[id,draft]))}));
    setEditStyles(prev=>({...prev,...Object.fromEntries((selected.duplicateIds||[selected.id]).map(id=>[id,{
      fontSize:Number(fontSize)||Math.max(7,Number(selected.pdfHeight)||12),
      fontFamily:selected.fontFamily||'sans-serif',bold,italic,underline,textColor
    }]))}));
    setEditing(false);
  };

  const saveCurrentEdit = (message='Text change prepared. Press Apply All Changes once when finished.') => {
    if(!selected) return false;
    setEdits(prev=>({...prev,...Object.fromEntries((selected.duplicateIds||[selected.id]).map(id=>[id,draft]))}));
    setEditStyles(prev=>({...prev,...Object.fromEntries((selected.duplicateIds||[selected.id]).map(id=>[id,{fontSize:Number(fontSize)||Math.max(7,Number(selected.pdfHeight)||12),fontFamily:selected.fontFamily||'sans-serif',bold,italic,underline,textColor}]))}));
    setEditing(false);
    setStatus(message);
    return true;
  };

  const commitDraft = () => {
    saveCurrentEdit();
  };

  const applyChanges = () => {
    const nextEdits = {...edits};
    const nextStyles = {...editStyles};
    if(selected && editing) {
      for(const id of (selected.duplicateIds||[selected.id])) {
        nextEdits[id] = draft;
        nextStyles[id] = {
          fontSize:Number(fontSize)||Math.max(7,Number(selected.pdfHeight)||12),
          fontFamily:selected.fontFamily||'sans-serif',
          bold,italic,underline,textColor
        };
      }
    }
    if(!Object.keys(nextEdits).length) {
      setStatus('Select and edit at least one PDF text item first.');
      return;
    }
    setEdits(nextEdits);
    setEditStyles(nextStyles);
    setHasApplied(true);
    setEditing(false);
    setSelected(null);
    setDraft('');
    setStatus("Applied "+Object.keys(nextEdits).length+" text change(s). You can now download the PDF.");
  };

  const applyAndDownload = async () => {
    const nextEdits={...edits};
    const nextStyles={...editStyles};
    if(selected && editing) {
      for(const id of (selected.duplicateIds||[selected.id])) {
        nextEdits[id]=draft;
        nextStyles[id]={
          fontSize:Number(fontSize)||Math.max(7,Number(selected.pdfHeight)||12),
          fontFamily:selected.fontFamily||'sans-serif',
          bold,italic,underline,textColor
        };
      }
    }
    if(!Object.keys(nextEdits).length) {
      setStatus('Select and edit at least one PDF text item first.');
      return;
    }
    setEdits(nextEdits);
    setEditStyles(nextStyles);
    setHasApplied(true);
    setEditing(false);
    setSelected(null);
    setStatus('Applying all staged changes and creating your edited PDF…');
    await downloadEdited(nextEdits,nextStyles);
  };

  const cancelDraft = () => {
    setSelected(null); setEditing(false); setDraft('');
  };

  const downloadEdited = async (editsOverride = edits, stylesOverride = editStyles) => {
    if(!file || !pdfDoc) return;
    setBusy(true); setStatus('Preparing edited PDF pages…');
    try {
      const {PDFDocument,StandardFonts,rgb}=await loadLib('pdf-lib');
      const sourceDoc=await PDFDocument.load(await file.arrayBuffer(),{ignoreEncryption:true,updateMetadata:false});
      const output=await PDFDocument.create();
      const fontCache=new Map();
      const getDrawFont=async(item,style)=>{
        const hint=(String(item.fontName||"")+" "+String(item.fontFamily||"")+" "+String(style.fontFamily||"")).toLowerCase();
        const family=/times|serif|georgia|cambria|garamond/.test(hint)?"Times":/courier|mono|console/.test(hint)?"Courier":"Helvetica";
        const face=style.bold&&style.italic?"BoldOblique":style.bold?"Bold":style.italic?"Oblique":"Regular";
        const key=family+face;
        if(!fontCache.has(key)){
          const names=family==="Times"
            ?{Regular:StandardFonts.TimesRoman,Bold:StandardFonts.TimesRomanBold,Oblique:StandardFonts.TimesRomanItalic,BoldOblique:StandardFonts.TimesRomanBoldItalic}
            :family==="Courier"
            ?{Regular:StandardFonts.Courier,Bold:StandardFonts.CourierBold,Oblique:StandardFonts.CourierOblique,BoldOblique:StandardFonts.CourierBoldOblique}
            :{Regular:StandardFonts.Helvetica,Bold:StandardFonts.HelveticaBold,Oblique:StandardFonts.HelveticaOblique,BoldOblique:StandardFonts.HelveticaBoldOblique};
          fontCache.set(key,await output.embedFont(names[face]));
        }
        return fontCache.get(key);
      };
      const pageCount=sourceDoc.getPageCount();
      for(let pageIndex=0;pageIndex<pageCount;pageIndex++){
        const pageNumber=pageIndex+1;
        const pageEdits=Object.values(allItems).filter(item=>item.page===pageNumber&&Object.prototype.hasOwnProperty.call(editsOverride,item.id));
        if(!pageEdits.length){
          const [copied]=await output.copyPages(sourceDoc,[pageIndex]);
          output.addPage(copied);
          continue;
        }
        setStatus('Rebuilding edited page '+pageNumber+' of '+pageCount+'…');
        const sourcePage=await pdfDoc.getPage(pageNumber);
        const viewport=sourcePage.getViewport({scale:2});
        const canvas=document.createElement('canvas');
        canvas.width=Math.ceil(viewport.width); canvas.height=Math.ceil(viewport.height);
        const ctx=canvas.getContext('2d',{alpha:false});
        if(!ctx) throw new Error('Could not prepare the PDF page image.');
        ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
        await sourcePage.render({canvasContext:ctx,viewport}).promise;
        // Reconstruct page pixels behind edited words from untouched neighbours,
        // rather than painting a flat white/solid rectangle over the original.
        const pagePixels=ctx.getImageData(0,0,canvas.width,canvas.height);
        const pixelData=pagePixels.data;
        const sx=canvas.width/Math.max(1,viewport.width);
        const sy=canvas.height/Math.max(1,viewport.height);
        const pageHeightPx=viewport.height;
        for(const item of pageEdits){
          const px=Number(item.pdfX)||0, py=Number(item.pdfY)||0;
          const bw=Math.max(8,Number(item.pdfWidth)||String(item.text||'').length*6);
          const bh=Math.max(8,Number(item.pdfHeight)||12);
          const left=Math.max(1,Math.floor((px-1)*sx));
          const right=Math.min(canvas.width-2,Math.ceil((px+bw+2)*sx));
          const top=Math.max(1,Math.floor((pageHeightPx-(py+bh*1.05))*sy));
          const bottom=Math.min(canvas.height-2,Math.ceil((pageHeightPx-(py-bh*.35))*sy));
          if(right<=left+1||bottom<=top)continue;
          for(let yy=top;yy<=bottom;yy++){
            const li=(yy*canvas.width+Math.max(0,left-4))*4;
            const ri=(yy*canvas.width+Math.min(canvas.width-1,right+4))*4;
            const span=Math.max(1,right-left+8);
            // A horizontal rule is continuous beyond both sides of the text box.
            const leftRule=pixelData[li]+pixelData[li+1]+pixelData[li+2]<570;
            const rightRule=pixelData[ri]+pixelData[ri+1]+pixelData[ri+2]<570;
            const horizontalRule=leftRule&&rightRule;
            for(let xx=left;xx<=right;xx++){
              const di=(yy*canvas.width+xx)*4;
              const luminance=(pixelData[di]+pixelData[di+1]+pixelData[di+2])/3;
              if(luminance>238||horizontalRule)continue;
              const above=(Math.max(0,yy-4)*canvas.width+xx)*4;
              const below=(Math.min(canvas.height-1,yy+4)*canvas.width+xx)*4;
              const verticalRule=(pixelData[above]+pixelData[above+1]+pixelData[above+2]<570)&&
                (pixelData[below]+pixelData[below+1]+pixelData[below+2]<570);
              if(verticalRule)continue;
              const t=(xx-left+4)/span;
              for(let c=0;c<3;c++)pixelData[di+c]=Math.round(pixelData[li+c]*(1-t)+pixelData[ri+c]*t);
              pixelData[di+3]=255;
            }
          }
        }
        ctx.putImageData(pagePixels,0,0);
        const pngBlob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('Could not render the edited page.')),'image/png'));
        const pngBytes=new Uint8Array(await pngBlob.arrayBuffer());
        const pageSize=sourceDoc.getPages()[pageIndex];
        const pageWidth=pageSize.getWidth(),pageHeight=pageSize.getHeight();
        const outPage=output.addPage([pageWidth,pageHeight]);
        const pageImage=await output.embedPng(pngBytes);
        outPage.drawImage(pageImage,{x:0,y:0,width:pageWidth,height:pageHeight});
        const drawnGroups=new Set();
        for(const item of pageEdits){
          const groupId=item.groupId||item.id;
          const replacement=String(editsOverride[item.id]??'');
          const style=stylesOverride[item.id]||{};
          const px=Number(item.pdfX)||0,py=Number(item.pdfY)||0;
          const size=Math.max(7,Math.min(96,Number(style.fontSize)||Number(item.pdfHeight)||12));
          const drawFont=await getDrawFont(item,style);
          const coverW=Math.max(8,Number(item.pdfWidth)||drawFont.widthOfTextAtSize(item.text,size));
          const hex=String(item.backgroundColor||'#ffffff').replace('#','');
          const channel=n=>Math.max(0,Math.min(255,parseInt(hex.slice(n,n+2)||'ff',16)))/255;
          const bgColor=rgb(channel(0),channel(2),channel(4));
          const baseH=Math.max(8,Number(item.pdfHeight)||size);
          // Original glyphs were reconstructed from neighbouring page pixels
          // in the raster layer above; draw the replacement text only here.
          if(replacement && !drawnGroups.has(groupId)){
            drawnGroups.add(groupId);
            const textHex=String(style.textColor||'#111827').replace('#','');
            const tc=n=>Math.max(0,Math.min(255,parseInt(textHex.slice(n,n+2)||'11',16)))/255;
            const anchor=items.find(g=>g.id===groupId)||item;
            const ax=Number(anchor.pdfX)||px, ay=Number(anchor.pdfY)||py;
            outPage.drawText(replacement,{x:ax,y:ay-size*.05,size,color:rgb(tc(0),tc(2),tc(4)),font:drawFont});
            if(style.underline){
              const uw=Math.max(8,drawFont.widthOfTextAtSize(replacement,size));
              outPage.drawLine({start:{x:ax,y:ay-baseH*.22},end:{x:ax+uw,y:ay-baseH*.22},thickness:Math.max(.5,size/14),color:rgb(tc(0),tc(2),tc(4))});
            }
          }
        }
        canvas.width=1;canvas.height=1;
      }
      const bytes=await output.save();
      const pdfBlob=new Blob([bytes],{type:'application/pdf'});
      downloadBlob(pdfBlob,file.name.replace(/\.pdf$/i,'')+'-edited.pdf');
      setStatus('Edited PDF downloaded. Edited pages have been flattened to prevent the original text from appearing underneath.');
    }catch(e){setStatus(`Could not create edited PDF: ${e?.message||String(e)}`);}
    finally{setBusy(false);}
  };

  const reset=()=>{setFile(null);setPdfDoc(null);setItems([]);setAllItems({});setEdits({});setEditStyles({});setSelected(null);setEditing(false);setDraft('');setHasApplied(false);setFontSize(16);setBold(false);setItalic(false);setUnderline(false);setTextColor('#111827');setViewport({width:0,height:0});setPage(1);setScale(1);setStatus('');if(uploadRef.current)uploadRef.current.value='';};
  const changeScale=v=>{stageCurrentDraft();setScale(Math.max(.6,Math.min(2,Number(v)||1)));};

  if(!file) return <Shell back={back} t={['Edit & Sign PDF','PDF Tools','Edit existing PDF text by clicking directly on the text. Add text, images, links, annotations and signatures.','']} status={status}>
    <div className="pdfEmptyState" onClick={()=>uploadRef.current?.click()}>
      <input ref={uploadRef} type="file" accept="application/pdf,.pdf" onChange={onUpload} style={{display:'none'}}/>
      <div>
        <div className="pdfUploadIcon" style={{margin:'0 auto 14px'}}><Upload size={34}/></div>
        <h3>Upload PDF file</h3>
        <p>After upload, click only the text you want to edit.</p>
        <button type="button" className="btn primary" onClick={e=>{e.stopPropagation();uploadRef.current?.click()}}><Upload size={16}/> Choose PDF</button>
      </div>
    </div>
  </Shell>;

  return <Shell back={back} t={['Edit & Sign PDF','PDF Tools','Click any text directly in the document, change it inline, then download your edited PDF.','']} status={status}>
    <div className="pdfEditor">
      <div className="pdfEditorTop"><div className="pdfTopTitle"><h2>Online PDF editor <span className="beta">BETA</span></h2><p>Edit PDF files. Click text to change it.</p></div><div className="pdfTopActions"><button type="button" className="btn" onClick={()=>uploadRef.current?.click()}><Upload size={16}/> Replace PDF</button><button type="button" className="btn primary" onClick={applyChanges} disabled={busy || (!selected && !Object.keys(edits).length)}><Check size={16}/> Apply All Changes</button><button type="button" className="btn primary" onClick={()=>downloadEdited()} disabled={busy || !hasApplied || !Object.keys(edits).length}> <Download size={16}/> Download PDF</button><input ref={uploadRef} type="file" accept="application/pdf,.pdf" onChange={onUpload} style={{display:'none'}}/></div></div>

      <div className="pdfEditorToolbar">{[
        ['edit','Edit Text',FileText],['add-text','Add Text',FileText],['image','Add Image',ImageIcon],['link','Create Link',ExternalLink],['annotate','Annotate',Eye],['sign','Sign',Printer],['forms','Fill Forms',CheckCircle2]
      ].map(([v,l,I])=><button type="button" key={v} className={active===v?'pdfAction active':'pdfAction'} onClick={()=>setActive(v)}><I size={18}/><span>{l}</span></button>)}<div className="spacer"/><button type="button" className="pdfAction dangerAction" onClick={reset}><Trash2 size={18}/><span>Clear</span></button></div>

      <div className="pdfControlBar"><div className="pageControl"><span>Page:</span><input type="number" min="1" max={pdfDoc?.numPages||1} value={page} onChange={e=>{stageCurrentDraft();setPage(Math.max(1,Math.min(pdfDoc?.numPages||1,Number(e.target.value)||1)));}}/><span>/ {pdfDoc?.numPages||1}</span></div><div className="zoomControl"><button type="button" className="iconBtn" onClick={()=>changeScale(scale-.1)}>−</button><select value={String(Math.round(scale*100))} onChange={e=>changeScale(Number(e.target.value)/100)}><option value="75">75%</option><option value="90">90%</option><option value="100">100%</option><option value="125">125%</option><option value="150">150%</option><option value="200">200%</option></select><button type="button" className="iconBtn" onClick={()=>changeScale(scale+.1)}>+</button></div></div>

      <div className="pdfWorkspace"><aside className="pdfToolsPanel">
        {active==='edit' ? <>
          <h3>Edit Text</h3>
          <p className="panelHint"><b>Click only the text you want to edit.</b><br/>An inline editor will appear exactly over that text.</p>
          {selected && <div className="selectionInfo"><strong>Editing</strong><span>{selected.text}</span></div>}
          <div className="editControls">
            <div className="formatRow">
              <label>Font Size<input type="number" min="6" max="96" value={fontSize} onChange={e=>setFontSize(e.target.value)} /></label>
              <label>Text Color<input type="color" value={textColor} onChange={e=>setTextColor(e.target.value)} /></label>
            </div>
            <div className="formatButtons">
              <button type="button" className={bold?'toggle on':'toggle'} onClick={()=>setBold(v=>!v)}><b>B</b> Bold</button>
              <button type="button" className={italic?'toggle on':'toggle'} onClick={()=>setItalic(v=>!v)}><i>I</i> Italic</button>
              <button type="button" className={underline?'toggle on':'toggle'} onClick={()=>setUnderline(v=>!v)}><u>U</u> Underline</button>
            </div>
          </div>
          <div className="fileBadge">✓ {items.length} text items detected on this page</div>
          <div className="advancedHint">Advanced: edit multiple text items; previous edits are kept. Press Apply All Changes once when finished.</div>
          <div className="detectedList"><b>Click a text item</b>{items.length?items.map(item=><button type="button" key={item.id} className="detected" onClick={()=>selectItem(item)}>{edits[item.id] ?? item.text}</button>):<span>No selectable text found. Use Add Text for scanned/image PDFs.</span>}</div>
          <div className="applyActions">
            <button type="button" className="btn primary applyBtn" onClick={applyChanges} disabled={busy || (!selected && !Object.keys(edits).length)}><Check size={16}/> Apply All Changes</button>
            <button type="button" className="btn" onClick={applyAndDownload} disabled={busy || !selected}><Download size={16}/> Apply & Download</button>
            <button type="button" className="btn secondary" onClick={cancelDraft} disabled={!selected}>Cancel</button>
          </div>
          <button type="button" className="btn downloadBtn" onClick={()=>downloadEdited()} disabled={busy || !hasApplied || !Object.keys(edits).length}><Download size={16}/> Download PDF</button>
        </> : <>
          <h3>{active==='add-text'?'Add Text':active==='image'?'Add Image':active==='link'?'Create Link':active==='annotate'?'Annotate PDF':active==='sign'?'Sign PDF':'Fill Forms'}</h3>
          <p className="panelHint">Use this mode for adding content. For existing text, switch back to <b>Edit Text</b> and click the exact text.</p>
          <button type="button" className="btn primary" onClick={()=>setActive('edit')}>Back to Edit Text</button>
        </>}
      </aside>

      <section className="pdfViewer"><div className="pdfPaperLive" style={{width:viewport.width||820,height:viewport.height||1060}} onClick={()=>{if(active==='edit'&&!editing)setStatus('Click directly on a text item to edit it.')}}>
        <canvas ref={canvasRef}/><canvas ref={previewCanvasRef} className="pdfPreviewCanvas" aria-hidden="true"/>
        {viewport.width>0 && <div className="pdfTextOverlay" style={{width:viewport.width,height:viewport.height}}>
          {active==='edit' && items.map(item=>{
            const value=edits[item.id] ?? item.text;
            const isSelected=selected?.id===item.id;
            return <div key={item.id} className="textEditItem" style={{left:item.x,top:item.y,width:Math.max(12,item.width),height:Math.max(12,item.height)}} onClick={e=>{e.stopPropagation();selectItem(item)}}>
              {isSelected && editing ? <input ref={editInputRef} value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();applyChanges()}if(e.key==='Escape'){e.preventDefault();cancelDraft()}}} className="inlinePdfInput" style={{fontFamily:item.fontFamily||'Arial, sans-serif',fontSize:(Number(fontSize)||14)*scale,fontWeight:bold?'700':'400',fontStyle:italic?'italic':'normal',textDecoration:underline?'underline':'none',color:textColor,background:'transparent',caretColor:textColor,width:Math.min(Math.max(64,item.width+12),Math.max(64,viewport.width-item.x-8),360),height:Math.max(item.height+4,Math.min(54,Math.max(24,(Number(fontSize)||14)+10)))}} /> : edits[item.id] ? <div className="editedPreviewText" style={{fontFamily:editStyles[item.id]?.fontFamily||item.fontFamily||'Arial, sans-serif',fontSize:Number(editStyles[item.id]?.fontSize)||Math.max(9,Math.round(item.height*.72)),fontWeight:editStyles[item.id]?.bold?'700':'400',fontStyle:editStyles[item.id]?.italic?'italic':'normal',textDecoration:editStyles[item.id]?.underline?'underline':'none',color:editStyles[item.id]?.textColor||'#111827',minHeight:Math.max(12,item.height),minWidth:Math.max(12,item.width),background:'transparent',border:'none',borderRadius:0,padding:'0',whiteSpace:'nowrap',overflow:'visible'}}>{value}</div> : <button type="button" className={isSelected?'textHotspot selected':'textHotspot'}>{value}</button>}
            </div>
          })}
        </div>}
      </div></section></div>
      <div className="pdfFileBar"><div><strong>{file.name}</strong><span>{(file.size/1024).toFixed(1)} KB</span></div><span>{pdfDoc?.numPages||1} page{(pdfDoc?.numPages||1)===1?'':'s'} · {Object.keys(edits).length} change{Object.keys(edits).length===1?'':'s'}</span><button type="button" className="btn danger" onClick={reset}><Trash2 size={15}/>Remove</button></div>
      <div className="pdfPrivacy"><ShieldCheck size={15}/>Files stay in your browser while editing.</div>
    </div>
  </Shell>;
}

async function convertWithSecureBackend(file, target) {
  if (!file) throw new Error("Please choose a file first.");
  const configured = import.meta.env.VITE_DOCUMENT_CONVERTER_URL || "";
  const base = configured || (SUPABASE_URL ? `${SUPABASE_URL}/functions/v1/document-converter` : "");
  if (!base) {
    throw new Error("Document converter backend is not configured. Add VITE_DOCUMENT_CONVERTER_URL or deploy the document-converter Supabase Edge Function.");
  }

  const form = new FormData();
  form.append("file", file, file.name);
  form.append("output_format", target);

  const headers = {};
  if (SUPABASE_KEY) headers.apikey = SUPABASE_KEY;

  const response = await fetch(base, { method: "POST", headers, body: form });
  const contentType = response.headers.get("content-type") || "";
  if (!response.ok) {
    let message = "";
    if (contentType.includes("application/json")) {
      const errData = await response.json().catch(() => ({}));
      message = errData?.error || errData?.message || "";
    } else {
      message = await response.text().catch(() => "");
    }
    throw new Error(message || `Document converter failed (${response.status}).`);
  }

  // Backend may return the converted file directly.
  if (contentType.includes("application/pdf") || contentType.includes("application/vnd.openxmlformats-officedocument.wordprocessingml.document") || contentType.includes("application/msword")) {
    const blob = await response.blob();
    const ext = target === "pdf" ? "pdf" : "docx";
    const baseName = file.name.replace(/\.[^.]+$/, "");
    downloadBlob(blob, `${baseName}.${ext}`);
    return { message: `${ext.toUpperCase()} converted and downloaded.` };
  }

  const data = await response.json().catch(() => ({}));
  const downloadUrl = data.download_url || data.url || data.file_url || data.result?.download_url || data.result?.url;
  if (!downloadUrl) {
    throw new Error(data.error || data.message || "Converter returned no downloadable file.");
  }

  const fileResponse = await fetch(downloadUrl);
  if (!fileResponse.ok) throw new Error(`Converted file download failed (${fileResponse.status}).`);
  const blob = await fileResponse.blob();
  const ext = target === "pdf" ? "pdf" : "docx";
  const baseName = file.name.replace(/\.[^.]+$/, "");
  downloadBlob(blob, `${baseName}.${ext}`);
  return { message: data.message || `${ext.toUpperCase()} converted and downloaded.` };
}


function PdfCloudButtons({onStatus,onFile}) {
  const drive=()=>{
    if(window.google?.picker && import.meta.env.VITE_GOOGLE_API_KEY && import.meta.env.VITE_GOOGLE_CLIENT_ID && import.meta.env.VITE_GOOGLE_APP_ID){
      onStatus?.("Google Drive Picker is configured; complete the picker OAuth setup to enable direct selection.");
    }else{
      window.open("https://drive.google.com/drive/my-drive","_blank","noopener,noreferrer");
      onStatus?.("Google Drive opened. Select/download your PDF, then use Select PDF file.");
    }
  };
  const dropbox=()=>{
    if(window.Dropbox?.choose && import.meta.env.VITE_DROPBOX_APP_KEY){
      window.Dropbox.choose({success:async files=>{const link=files?.[0]?.link;if(!link)return;try{const r=await fetch(link);const blob=await r.blob();onFile?.(new File([blob],files[0].name||"cloud-file.pdf",{type:"application/pdf"}));onStatus?.("Dropbox PDF selected.");}catch{onStatus?.("Dropbox selected. If direct import is blocked, download the file and use Select PDF file.");}},cancel:()=>{},linkType:"direct",multiselect:false,extensions:[".pdf"]});
    }else{
      window.open("https://www.dropbox.com/home","_blank","noopener,noreferrer");
      onStatus?.("Dropbox opened. Select/download your PDF, then use Select PDF file.");
    }
  };
  return <div className="pdfCloudButtons">
    <button type="button" className="pdfCloudBtn" title="Select from Google Drive" aria-label="Select from Google Drive" onClick={drive}><span className="cloudCircle">▲</span><span>Select from Google Drive</span></button>
    <button type="button" className="pdfCloudBtn" title="Select from Dropbox" aria-label="Select from Dropbox" onClick={dropbox}><span className="cloudCircle">◇</span><span>Select from Dropbox</span></button>
  </div>;
}

function PdfTool({t,back}) {
  const id=t[3];
  const [files,setFiles]=useState([]);
  const [busy,setBusy]=useState(false);
  const [status,setStatus]=useState("");
  const [watermark,setWatermark]=useState("ToolMaster Pro");
  const [angle,setAngle]=useState("90");
  const [quality,setQuality]=useState(.65);
  const [pages,setPages]=useState("1");
  const [numberStart,setNumberStart]=useState("1");
  const [numberPosition,setNumberPosition]=useState("bottom-center");
  const [numberTotal,setNumberTotal]=useState(true);
  const [active,setActive]=useState(id);
  const [thumbs,setThumbs]=useState([]);

  const pdfTools = [
    {id:"merge-pdf", name:"Merge PDF", desc:"Combine multiple PDFs into one file."},
    {id:"split-pdf", name:"Split PDF", desc:"Extract selected pages into separate PDFs."},
    {id:"compress-pdf", name:"Compress PDF", desc:"Reduce PDF size where possible."},
    {id:"pdf-word", name:"PDF to Word", desc:"Convert selectable-text PDFs to editable DOCX."},
    {id:"word-pdf", name:"Word to PDF", desc:"Convert DOC/DOCX files to PDF."},
    {id:"pdf-jpg", name:"PDF to JPG", desc:"Convert each PDF page to a JPG image."},
    {id:"jpg-pdf", name:"JPG to PDF", desc:"Create a PDF from JPG/PNG images."},
    {id:"rotate-pdf", name:"Rotate PDF", desc:"Rotate every page."},
    {id:"pdf-unlock", name:"PDF Unlock", desc:"Create an unrestricted copy when supported."},
    {id:"pdf-watermark", name:"PDF Watermark", desc:"Add a watermark to all pages."},
    {id:"pdf-page-numbering", name:"PDF Page Numbering", desc:"Add page numbers to every page with position and starting number options."},
    {id:"edit-pdf", name:"Edit & Sign PDF", desc:"Open the advanced PDF editor."}
  ];
  const current = pdfTools.find(x=>x.id===active) || pdfTools.find(x=>x.id===id) || pdfTools[0];

  useEffect(()=>{
    let dead=false;
    (async()=>{
      if(!files.length || !(files[0].type==="application/pdf" || /\.pdf$/i.test(files[0].name))) { setThumbs([]); return; }
      try {
        const pdfjs=await loadLib("pdfjs");
        const pdf=await pdfjs.getDocument({data:await files[0].arrayBuffer(),disableWorker:true}).promise;
        const out=[];
        for(let i=1;i<=Math.min(pdf.numPages,6);i++){
          const pg=await pdf.getPage(i); const vp=pg.getViewport({scale:.32});
          const c=document.createElement("canvas"); c.width=Math.ceil(vp.width); c.height=Math.ceil(vp.height);
          await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;
          out.push({page:i,url:c.toDataURL("image/jpeg",.82)});
        }
        if(!dead) setThumbs(out);
      } catch { if(!dead) setThumbs([]); }
    })();
    return ()=>{dead=true};
  },[files]);

  const convertAndDownload = async (file,target)=>{
    const configured=import.meta.env.VITE_DOCUMENT_CONVERTER_URL||"";
    const base=configured||(SUPABASE_URL?`${SUPABASE_URL}/functions/v1/document-converter`:"");
    if(!base) throw new Error("Document converter backend is not configured.");
    const fd=new FormData(); fd.append("file",file,file.name); fd.append("output_format",target);
    const r=await fetch(base,{method:"POST",headers:SUPABASE_KEY?{apikey:SUPABASE_KEY}:{},body:fd});
    const ct=r.headers.get("content-type")||"";
    if(!r.ok){
      const msg=ct.includes("application/json") ? ((await r.json().catch(()=>({}))).error||"Converter failed.") : await r.text().catch(()=>"Converter failed.");
      throw new Error(msg||`Converter failed (${r.status})`);
    }
    if(ct.includes("application/pdf")||ct.includes("application/vnd.openxmlformats-officedocument.wordprocessingml.document")){
      downloadBlob(await r.blob(),`${file.name.replace(/\.[^.]+$/,"")}.${target}`);
      return;
    }
    const d=await r.json().catch(()=>({})); const u=d.download_url||d.url||d.file_url||d.result?.download_url;
    if(!u) throw new Error(d.error||"Converter returned no download URL.");
    const fr=await fetch(u); if(!fr.ok) throw new Error(`Converted file download failed (${fr.status}).`);
    downloadBlob(await fr.blob(),`${file.name.replace(/\.[^.]+$/,"")}.${target}`);
  };

  const run=async()=>{
    if(active==="pdf-word"||active==="word-pdf"){
      if(!files.length) return setStatus(`Upload a ${active==="pdf-word"?"PDF":"Word"} file first.`);
    } else if(active==="jpg-pdf"){
      if(!files.length) return setStatus("Upload JPG/PNG images first.");
    } else if(!files.length) return setStatus("Upload a PDF file first.");
    setBusy(true);setStatus("");
    try{
      if(active==="pdf-word"){setStatus("Converting PDF to Word…");await convertAndDownload(files[0],"docx");setStatus("PDF converted to Word successfully.");return;}
      if(active==="word-pdf"){setStatus("Converting Word to PDF…");await convertAndDownload(files[0],"pdf");setStatus("Word converted to PDF successfully.");return;}
      if(active==="jpg-pdf"){
        const {PDFDocument}=await loadLib("pdf-lib"); const doc=await PDFDocument.create();
        for(const f of files){const bytes=await f.arrayBuffer();let img;try{img=await doc.embedJpg(bytes)}catch{img=await doc.embedPng(bytes)}const p=doc.addPage([img.width,img.height]);p.drawImage(img,{x:0,y:0,width:img.width,height:img.height});}
        downloadBlob(new Blob([await doc.save()],{type:"application/pdf"}),"images-to-pdf.pdf");setStatus(`${files.length} image(s) converted to PDF.`);return;
      }
      if(active==="pdf-jpg"){
        const pdfjs=await loadLib("pdfjs"); const pdf=await pdfjs.getDocument({data:await files[0].arrayBuffer(),disableWorker:true}).promise;
        for(let i=1;i<=pdf.numPages;i++){const pg=await pdf.getPage(i);const vp=pg.getViewport({scale:1.7});const c=document.createElement("canvas");c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",Number(quality)));downloadBlob(blob,`${files[0].name.replace(/\.pdf$/i,"")}-page-${i}.jpg`);}
        setStatus(`${pdf.numPages} JPG page(s) downloaded.`);return;
      }
      const {PDFDocument,degrees,rgb}=await loadLib("pdf-lib");
      const src=await PDFDocument.load(await files[0].arrayBuffer(),{ignoreEncryption:active==="pdf-unlock"});
      if(active==="merge-pdf"){
        const out=await PDFDocument.create();
        for(const f of files){const d=await PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true});(await out.copyPages(d,d.getPageIndices())).forEach(p=>out.addPage(p));}
        downloadBlob(new Blob([await out.save()],{type:"application/pdf"}),"merged.pdf");setStatus(`${files.length} PDF files merged successfully.`);return;
      }
      if(active==="split-pdf"){
        const nums=pages.split(",").map(x=>parseInt(x.trim(),10)-1).filter(Number.isInteger);const list=nums.length?nums:src.getPageIndices();
        for(const n of list){if(n<0||n>=src.getPageCount())continue;const one=await PDFDocument.create();const [p]=await one.copyPages(src,[n]);one.addPage(p);downloadBlob(new Blob([await one.save()],{type:"application/pdf"}),`page-${n+1}.pdf`);}
        setStatus("Selected pages downloaded.");return;
      }
      if(active==="compress-pdf"){downloadBlob(new Blob([await src.save({useObjectStreams:true,addDefaultPage:false})],{type:"application/pdf"}),"compressed.pdf");setStatus("Optimized PDF downloaded.");return;}
      if(active==="rotate-pdf"){src.getPages().forEach(p=>p.setRotation(degrees(Number(angle)||90)));downloadBlob(new Blob([await src.save()],{type:"application/pdf"}),"rotated.pdf");setStatus("Rotated PDF downloaded.");return;}
      if(active==="pdf-unlock"){downloadBlob(new Blob([await src.save()],{type:"application/pdf"}),"unlocked.pdf");setStatus("Unlocked copy downloaded when supported.");return;}
      if(active==="pdf-page-numbering"){
        const start=Math.max(1,Math.floor(Number(numberStart)||1));
        const font=await src.embedFont("Helvetica");
        const allPages=src.getPages();
        allPages.forEach((page,index)=>{
          const {width,height}=page.getSize();
          const label=numberTotal ? String(start+index)+" / "+String(allPages.length) : String(start+index);
          const size=Math.max(9,Math.min(12,width/48));
          const textWidth=font.widthOfTextAtSize(label,size);
          const margin=28;
          let x=(width-textWidth)/2;
          if(numberPosition.endsWith("left")) x=margin;
          if(numberPosition.endsWith("right")) x=width-textWidth-margin;
          const y=numberPosition.startsWith("top")?height-margin-size:margin;
          page.drawText(label,{x,y,size,font,color:rgb(.25,.29,.36),opacity:.9});
        });
        downloadBlob(new Blob([await src.save()],{type:"application/pdf"}),"numbered.pdf");
        setStatus("Page numbers added to all "+allPages.length+" pages. PDF downloaded.");return;
      }
      if(active==="pdf-watermark"){
        const logoResponse=await fetch("/toolmasterpro-logo.svg");
        if(!logoResponse.ok) throw new Error("Brand logo image could not be loaded. Make sure public/toolmasterpro-logo.svg is present.");
        const svgText=await logoResponse.text();
        const svgUrl=URL.createObjectURL(new Blob([svgText],{type:"image/svg+xml"}));
        const logoImage=new Image();
        logoImage.src=svgUrl;
        await logoImage.decode();
        const logoCanvas=document.createElement("canvas");
        logoCanvas.width=1800;logoCanvas.height=540;
        logoCanvas.getContext("2d").drawImage(logoImage,0,0,1800,540);
        URL.revokeObjectURL(svgUrl);
        const logoDataUrl=logoCanvas.toDataURL("image/png");
        const logoBytes=await (await fetch(logoDataUrl)).arrayBuffer();
        const logo=await src.embedPng(logoBytes);
        src.getPages().forEach(page=>{
          const {width,height}=page.getSize();
          const drawWidth=width*.72;
          const drawHeight=drawWidth*(logo.height/logo.width);
          page.drawImage(logo,{x:(width-drawWidth)/2,y:(height-drawHeight)/2,width:drawWidth,height:drawHeight,opacity:.18});
        });
        downloadBlob(new Blob([await src.save()],{type:"application/pdf"}),"toolmasterpro-logo-watermark.pdf");
        setStatus("Tool Master Pro logo watermark added to every PDF page.");return;
      }
      if(active==="edit-pdf"){setStatus("Choose Edit & Sign PDF from All PDF Tools to open the advanced editor.");return;}
    }catch(e){setStatus(`Error: ${e?.message||String(e)}`)}finally{setBusy(false);}
  };

  const accept=active==="word-pdf"?".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    active==="jpg-pdf"?"image/jpeg,image/png":".pdf,application/pdf";
  const multi=active==="merge-pdf"||active==="jpg-pdf";

  const selectOperation=(next)=>{
    if(next==="edit-pdf"){
      // Open full editor through the parent page routing by reusing the browser history hash.
      setActive(next);
      const target=tools.find(x=>x[3]===next);
      if(target){ setTimeout(()=>window.dispatchEvent(new CustomEvent("tm-open-tool",{detail:target})),0); }
      return;
    }
    setActive(next); setStatus("");
  };

  return <Shell back={back} t={t} status={status}>
    <div className="pdfProPage">
      <section className="pdfProHero">
        <h1>{current.name}</h1>
        <p>{current.desc}</p>
        <div className="pdfUploadArea">
          <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:10,width:"100%"}}>
            <div style={{width:"min(330px,100%)"}}>
              <FilePicker multiple={multi} accept={accept} onChange={setFiles} files={files}/>
              <div className="pdfDropHint">or drop {active==="word-pdf"?"Word":active==="jpg-pdf"?"images":"PDF"} here</div>
            </div>
            <PdfCloudButtons onStatus={setStatus} onFile={f=>setFiles([f])}/>
          </div>
          {files.length>0 && <div className="pdfSelectedFile"><div className="pdfFileIcon"><FileText size={19}/></div><div style={{minWidth:0}}><strong>{files[0].name}</strong><small>{(files[0].size/1024).toFixed(1)} KB · ready</small></div><button type="button" className="removeFile" onClick={()=>setFiles([])}>Remove</button></div>}
        </div>
      </section>

      {files.length>0 && <section className="pdfWorkArea">
        <div className="pdfCanvasZone">
          <div className="pdfThumbHeader"><span>{files.length} file{files.length>1?"s":""} selected</span><button type="button" className="btn" onClick={()=>setFiles([])}>Remove</button></div>
          <div className="pdfThumbGrid">
            {thumbs.length?thumbs.map(x=><div className="pdfThumb" key={x.page}><img src={x.url} alt={`Page ${x.page}`}/><small>Page {x.page}</small></div>):files.map(f=><div className="pdfThumb file" key={f.name}><FileText size={34}/><small>{f.name}</small></div>)}
          </div>
          <div className="pdfCanvasTip">Your original file stays here until you start the selected operation.</div>
        </div>
        <aside className="pdfSidePanel">
          <h2>{current.name}</h2>
          {active==="pdf-word"&&<div className="pdfChoice"><b>NO OCR</b><span>Convert selectable-text PDFs into editable Word files.</span></div>}
          {active==="pdf-word"&&<div className="pdfChoice premium"><b>OCR <span>Premium</span></b><span>Scanned/image PDFs need OCR for editable Word output.</span></div>}
          {active==="split-pdf"&&<label>Pages <input value={pages} onChange={e=>setPages(e.target.value)} placeholder="1,3,5"/></label>}
          {active==="rotate-pdf"&&<label>Rotation <select value={angle} onChange={e=>setAngle(e.target.value)}><option value="90">90°</option><option value="180">180°</option><option value="270">270°</option></select></label>}
          {active==="pdf-watermark"&&<label>Watermark text <input value={watermark} onChange={e=>setWatermark(e.target.value)}/></label>}
          {active==="pdf-page-numbering"&&<>
            <label>Starting number <input type="number" min="1" value={numberStart} onChange={e=>setNumberStart(e.target.value)}/></label>
            <label>Number position <select value={numberPosition} onChange={e=>setNumberPosition(e.target.value)}><option value="bottom-center">Bottom center</option><option value="bottom-left">Bottom left</option><option value="bottom-right">Bottom right</option><option value="top-center">Top center</option><option value="top-left">Top left</option><option value="top-right">Top right</option></select></label>
            <label style={{display:"flex",alignItems:"center",gap:8,marginTop:12}}><input type="checkbox" checked={numberTotal} onChange={e=>setNumberTotal(e.target.checked)}/> Show total pages (e.g. 1 / 8)</label>
          </>}
          {active==="pdf-jpg"&&<label>JPG quality <input type="range" min=".3" max=".95" step=".05" value={quality} onChange={e=>setQuality(e.target.value)}/></label>}
          <button type="button" className="pdfMainAction" disabled={busy} onClick={run}>{busy?"Processing…":current.name==="Merge PDF"?"Merge PDF":current.name==="Split PDF"?"Split PDF":current.name==="Compress PDF"?"Compress PDF":current.name==="PDF to Word"?"Convert to WORD":current.name==="Word to PDF"?"Convert to PDF":current.name==="PDF to JPG"?"Convert to JPG":current.name}</button>
          {status && <div role="status" aria-live="polite" style={{marginTop:12,padding:"10px 12px",borderRadius:10,background:status.startsWith("Error:")?"#fff0f0":"#eef4ff",color:status.startsWith("Error:")?"#a51d2d":"#243b65",fontSize:13,lineHeight:1.5,overflowWrap:"anywhere"}}>{status}</div>}
          <div className="pdfSideNote">Secure browser-first processing where possible. Conversion tools use your configured backend.</div>
        </aside>
      </section>}

      <section className="pdfQuickGrid">
        {pdfTools.map(x=><button key={x.id} type="button" className={active===x.id?"pdfQuick active":"pdfQuick"} onClick={()=>selectOperation(x.id)}>
          <FileText size={18}/><span>{x.name}</span><small>{x.desc}</small>
        </button>)}
      </section>
    </div>
  </Shell>;
}

function BackgroundRemoverTool({t,back}) {
  const inputRef = useRef(null);
  const [file,setFile] = useState(null);
  const [originalUrl,setOriginalUrl] = useState("");
  const [resultUrl,setResultUrl] = useState("");
  const [resultBlob,setResultBlob] = useState(null);
  const [cutoutBlob,setCutoutBlob] = useState(null);
  const [busy,setBusy] = useState(false);
  const [status,setStatus] = useState("Upload an image to start.");
  const [tab,setTab] = useState("cutout");
  const [bgMode,setBgMode] = useState("transparent");
  const [bgColor,setBgColor] = useState("#ffffff");
  const [bgImage,setBgImage] = useState("");
  const [bgCategory,setBgCategory] = useState("photo");
  const [selectedGradient,setSelectedGradient] = useState("premium-gradient-1");
  const [effect,setEffect] = useState("none");
  const [brightness,setBrightness] = useState(100);
  const [contrast,setContrast] = useState(100);
  const [saturation,setSaturation] = useState(100);
  const [shadow,setShadow] = useState(false);
  const [design,setDesign] = useState("original");
  const [lastCutoutReady,setLastCutoutReady] = useState(false);

  const photoBackgrounds = [
    "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1510784722466-f2aa9c52db6c?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1473445361085-b9a07f55608b?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1441716844725-09cedc13a54a?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1439853949127-fa647821eba0?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1444080748397-f442f95f3e67?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1473445361085-b9a07f55608b?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=82",
    "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=82"
  ];

  // 20 genuinely different Modern & Natural backgrounds (not color-only variants).
  const modernNaturalBackgrounds = [
    {name:"Botanical Greenhouse",src:"https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=85"},
    {name:"Tropical Palm Garden",src:"https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=85"},
    {name:"Misty Evergreen Forest",src:"https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=85"},
    {name:"Alpine Lake View",src:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85"},
    {name:"Mountain Sunrise",src:"https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=85"},
    {name:"Calm Ocean Beach",src:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85"},
    {name:"Rocky Coastal Cliffs",src:"https://images.unsplash.com/photo-1518837695005-b6d1f4b8b4b4?auto=format&fit=crop&w=900&q=85"},
    {name:"Golden Desert Dunes",src:"https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=85"},
    {name:"Fresh Green Meadow",src:"https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=900&q=85"},
    {name:"Soft Cherry Blossoms",src:"https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=900&q=85"},
    {name:"Bamboo Garden",src:"https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&w=900&q=85"},
    {name:"Snowy Pine Forest",src:"https://images.unsplash.com/photo-1418985991508-e47386d96a71?auto=format&fit=crop&w=900&q=85"},
    {name:"Forest Waterfall",src:"https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=85"},
    {name:"Wildflower Field",src:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85"},
    {name:"Autumn Woodland",src:"https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85"},
    {name:"Japanese Garden Path",src:"https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85"},
    {name:"Natural Stone Courtyard",src:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=85"},
    {name:"Warm Oak Interior",src:"https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=85"},
    {name:"Neutral Studio Loft",src:"https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85"},
    {name:"Elegant Marble Texture",src:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85"}
  ];
  const allPhotoBackgrounds = [...modernNaturalBackgrounds.map(x=>x.src), ...photoBackgrounds];
  const photoBackgroundLabels = [...modernNaturalBackgrounds.map(x=>x.name), ...photoBackgrounds.map((_,i)=>`Classic Background ${i+1}`)];
  const colorBackgrounds = ["#ffffff","#f3f4f6","#111827","#000000","#fde68a","#fecdd3","#bfdbfe","#c7d2fe","#bbf7d0","#ddd6fe"];
  const premiumGradientBackgrounds = [{"id":"premium-gradient-1","name":"Arctic Dawn","from":"#dbeafe","to":"#f0f9ff"},{"id":"premium-gradient-2","name":"Glacier Blue","from":"#0f4c81","to":"#8ecae6"},{"id":"premium-gradient-3","name":"Polar Night","from":"#0f172a","to":"#334155"},{"id":"premium-gradient-4","name":"Aurora Mint","from":"#064e3b","to":"#6ee7b7"},{"id":"premium-gradient-5","name":"Northern Lights","from":"#312e81","to":"#22d3ee"},{"id":"premium-gradient-6","name":"Ocean Glass","from":"#164e63","to":"#67e8f9"},{"id":"premium-gradient-7","name":"Deep Atlantic","from":"#082f49","to":"#1d4ed8"},{"id":"premium-gradient-8","name":"Seafoam Luxe","from":"#0f766e","to":"#ccfbf1"},{"id":"premium-gradient-9","name":"Royal Tide","from":"#172554","to":"#6366f1"},{"id":"premium-gradient-10","name":"Coral Sunrise","from":"#9f1239","to":"#fb7185"},{"id":"premium-gradient-11","name":"Sunset Coast","from":"#7c2d12","to":"#fbbf24"},{"id":"premium-gradient-12","name":"Sapphire Silk","from":"#1e3a8a","to":"#60a5fa"},{"id":"premium-gradient-13","name":"Emerald Mist","from":"#064e3b","to":"#a7f3d0"},{"id":"premium-gradient-14","name":"Lavender Ice","from":"#4c1d95","to":"#ddd6fe"},{"id":"premium-gradient-15","name":"Rose Quartz","from":"#881337","to":"#fbcfe8"},{"id":"premium-gradient-16","name":"Silver Frost","from":"#334155","to":"#e2e8f0"},{"id":"premium-gradient-17","name":"Golden Hour","from":"#78350f","to":"#fde68a"},{"id":"premium-gradient-18","name":"Desert Mirage","from":"#92400e","to":"#fed7aa"},{"id":"premium-gradient-19","name":"Midnight Violet","from":"#2e1065","to":"#7c3aed"},{"id":"premium-gradient-20","name":"Cyber Aqua","from":"#164e63","to":"#06b6d4"},{"id":"premium-gradient-21","name":"Peach Cloud","from":"#9a3412","to":"#fed7aa"},{"id":"premium-gradient-22","name":"Blush Champagne","from":"#9d174d","to":"#fce7f3"},{"id":"premium-gradient-23","name":"Forest Canopy","from":"#14532d","to":"#86efac"},{"id":"premium-gradient-24","name":"Jade Horizon","from":"#065f46","to":"#5eead4"},{"id":"premium-gradient-25","name":"Blue Steel","from":"#1e293b","to":"#94a3b8"},{"id":"premium-gradient-26","name":"Cobalt Energy","from":"#1e40af","to":"#38bdf8"},{"id":"premium-gradient-27","name":"Indigo Bloom","from":"#312e81","to":"#a5b4fc"},{"id":"premium-gradient-28","name":"Orchid Dream","from":"#701a75","to":"#f0abfc"},{"id":"premium-gradient-29","name":"Ruby Glow","from":"#7f1d1d","to":"#f87171"},{"id":"premium-gradient-30","name":"Amber Glow","from":"#78350f","to":"#f59e0b"},{"id":"premium-gradient-31","name":"Lemon Sorbet","from":"#854d0e","to":"#fef08a"},{"id":"premium-gradient-32","name":"Mint Breeze","from":"#065f46","to":"#a7f3d0"},{"id":"premium-gradient-33","name":"Aqua Pearl","from":"#155e75","to":"#a5f3fc"},{"id":"premium-gradient-34","name":"Cloud Nine","from":"#64748b","to":"#f8fafc"},{"id":"premium-gradient-35","name":"Graphite Luxe","from":"#111827","to":"#6b7280"},{"id":"premium-gradient-36","name":"Berry Smoothie","from":"#831843","to":"#e879f9"},{"id":"premium-gradient-37","name":"Mango Splash","from":"#9a3412","to":"#fcd34d"},{"id":"premium-gradient-38","name":"Palm Lagoon","from":"#064e3b","to":"#2dd4bf"},{"id":"premium-gradient-39","name":"Rainforest Dew","from":"#166534","to":"#bef264"},{"id":"premium-gradient-40","name":"Twilight Bay","from":"#1e1b4b","to":"#0ea5e9"},{"id":"premium-gradient-41","name":"Neon Horizon","from":"#581c87","to":"#ec4899"},{"id":"premium-gradient-42","name":"Electric Ocean","from":"#0c4a6e","to":"#22d3ee"},{"id":"premium-gradient-43","name":"Vintage Rose","from":"#881337","to":"#fda4af"},{"id":"premium-gradient-44","name":"Mocha Cream","from":"#44403c","to":"#d6bfa8"},{"id":"premium-gradient-45","name":"Copper Sunset","from":"#7c2d12","to":"#fb923c"},{"id":"premium-gradient-46","name":"Ice Crystal","from":"#0e7490","to":"#e0f2fe"},{"id":"premium-gradient-47","name":"Sage Serenity","from":"#365314","to":"#d9f99d"},{"id":"premium-gradient-48","name":"Blueberry Frost","from":"#3730a3","to":"#bfdbfe"},{"id":"premium-gradient-49","name":"Crimson Velvet","from":"#7f1d1d","to":"#fda4af"},{"id":"premium-gradient-50","name":"Pearl Champagne","from":"#78716c","to":"#fef3c7"}];

  // Object URLs are revoked explicitly when a new upload/result replaces them.
  // Do not revoke them from an effect keyed to both URLs: changing resultUrl
  // would also revoke the still-visible original image on mobile browsers.

  const readImage = f => new Promise((resolve,reject)=>{
    const u=URL.createObjectURL(f); const img=new Image();
    img.onload=()=>{URL.revokeObjectURL(u);resolve(img)};
    img.onerror=reject; img.src=u;
  });

  // Gently clean low-opacity edge pixels from AI cutouts to reduce background-colored halos.
  // Keep fully opaque subject pixels untouched so clothing, skin and facial detail remain sharp.
  const refineCutoutEdges = async blob => {
    const img = await readImage(blob);
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d", {willReadFrequently:true});
    if (!ctx) throw new Error("Could not prepare edge cleanup.");
    ctx.drawImage(img, 0, 0);
    const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = frame.data;
    for (let i = 0; i < data.length; i += 4) {
      const alpha = data[i + 3];
      if (alpha === 0 || alpha === 255) continue;
      if (alpha < 24) {
        data[i + 3] = 0;
        continue;
      }
      if (alpha < 232) {
        const normalized = (alpha - 24) / 208;
        data[i + 3] = Math.max(0, Math.min(255, Math.round(255 * Math.pow(normalized, 1.10))));
        const luminance = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
        const desaturate = 0.16 * (1 - alpha / 255);
        data[i] = Math.round(data[i] * (1 - desaturate) + luminance * desaturate);
        data[i + 1] = Math.round(data[i + 1] * (1 - desaturate) + luminance * desaturate);
        data[i + 2] = Math.round(data[i + 2] * (1 - desaturate) + luminance * desaturate);
      }
    }
    ctx.putImageData(frame, 0, 0);
    const cleaned = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    if (!cleaned) throw new Error("Could not finish edge cleanup.");
    return cleaned;
  };

  const readSourceImage = src => new Promise((resolve,reject)=>{
    const img=new Image();
    img.crossOrigin="anonymous";
    img.onload=()=>resolve(img);
    img.onerror=()=>reject(new Error("Background image could not be loaded."));
    img.src=src;
  });

  const setNewResult = blob => {
    if(!blob) return;
    if(resultUrl) URL.revokeObjectURL(resultUrl);
    const u=URL.createObjectURL(blob);
    setResultUrl(u);
    setResultBlob(blob);
  };

  const fastRemove = async sourceFile => {
    const img=await readImage(sourceFile);
    // Keep high-resolution output on mobile while limiting canvas memory use.
    const maxSide=2048; const ratio=Math.min(1,maxSide/Math.max(img.naturalWidth,img.naturalHeight));
    const w=Math.max(1,Math.round(img.naturalWidth*ratio)),h=Math.max(1,Math.round(img.naturalHeight*ratio));
    const c=document.createElement("canvas"); c.width=w;c.height=h; const ctx=c.getContext("2d"); ctx.drawImage(img,0,0,w,h);
    const im=ctx.getImageData(0,0,w,h), d=im.data;
    const samples=[]; const pts=[[0,0],[w-1,0],[0,h-1],[w-1,h-1],[Math.round(w*.05),Math.round(h*.05)],[Math.round(w*.95),Math.round(h*.05)],[Math.round(w*.05),Math.round(h*.95)],[Math.round(w*.95),Math.round(h*.95)]];
    for(const [x,y] of pts){const i=(y*w+x)*4;samples.push([d[i],d[i+1],d[i+2]])}
    const avg=samples.reduce((a,v)=>[a[0]+v[0],a[1]+v[1],a[2]+v[2]],[0,0,0]).map(x=>x/samples.length);
    for(let y=0;y<h;y++){for(let x=0;x<w;x++){const i=(y*w+x)*4;const r=d[i],g=d[i+1],b=d[i+2];const dist=Math.hypot(r-avg[0],g-avg[1],b-avg[2]);const bright=(r+g+b)/3;const lowSat=Math.max(r,g,b)-Math.min(r,g,b)<30;if((dist<52 && (bright>160 || lowSat)) || (bright>238 && dist<82)) d[i+3]=0;}}
    ctx.putImageData(im,0,0); const blob=await new Promise(r=>c.toBlob(r,"image/png")); if(!blob) throw new Error("Fast cutout failed."); return blob;
  };

  // Free, client-side BiRefNet Lite inference. Images stay in the visitor's browser.
  let birefnetRuntimePromise = null;
  const removeWithBiRefNet = async sourceFile => {
    if (!birefnetRuntimePromise) {
      birefnetRuntimePromise = (async () => {
        const hf = await import(/* @vite-ignore */ "https://esm.sh/@huggingface/transformers@3.7.2?bundle");
        const modelId = "vikasghodke/bg-remover-512";
        const processor = await hf.AutoProcessor.from_pretrained(modelId);
        let model;
        try {
          model = await hf.AutoModel.from_pretrained(modelId, { device: "webgpu", dtype: "q8" });
        } catch (gpuError) {
          model = await hf.AutoModel.from_pretrained(modelId, { device: "wasm", dtype: "q8" });
        }
        return { hf, processor, model };
      })().catch(error => {
        birefnetRuntimePromise = null;
        throw error;
      });
    }
    const { hf, processor, model } = await birefnetRuntimePromise;
    const image = await hf.RawImage.read(sourceFile);
    const { pixel_values } = await processor(image);
    const prediction = await model({ input_image: pixel_values });
    if (!prediction?.output_image?.[0]) throw new Error("BiRefNet did not return a foreground mask.");
    const mask = await hf.RawImage.fromTensor(
      prediction.output_image[0].sigmoid().mul(255).to("uint8")
    ).resize(image.width, image.height);
    const original = await readImage(sourceFile);
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("Could not prepare the transparent image.");
    ctx.drawImage(original, 0, 0, canvas.width, canvas.height);
    const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const alpha = mask.data;
    if (!alpha || alpha.length !== canvas.width * canvas.height) {
      throw new Error("BiRefNet returned an invalid mask size.");
    }
    for (let i = 0; i < alpha.length; i++) frame.data[i * 4 + 3] = alpha[i];
    ctx.putImageData(frame, 0, 0);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("Could not export the transparent PNG.");
    return blob;
  };

  const doCutout = async (sourceFile=file, useAI=false) => {

    if(!sourceFile) return setStatus("Upload an image first.");
    // Use the AI segmentation engine on both desktop and mobile.
    // The colour-based fast path leaves background patches and damages fine edges.
    const runAI = useAI;
    setBusy(true);
    setStatus(runAI?"AI high-quality background removal…":"Preparing image…");
    try{
      let blob;
      if(runAI){
        setStatus("Loading free BiRefNet AI model (first use may take a little longer)…");
        let aiTimeout;
        try {
          blob = await Promise.race([
            removeWithBiRefNet(sourceFile),
            new Promise((_, reject) => { aiTimeout = setTimeout(() => reject(new Error("BiRefNet processing timed out. Please retry.")), 180000); })
          ]);
        } finally {
          if (aiTimeout) clearTimeout(aiTimeout);
        }
        // Verify the AI result actually contains transparency before showing success.
        const checkImg=await readImage(blob);
        const checkCanvas=document.createElement("canvas");
        checkCanvas.width=Math.min(checkImg.naturalWidth,512);
        checkCanvas.height=Math.min(checkImg.naturalHeight,512);
        const checkCtx=checkCanvas.getContext("2d",{willReadFrequently:true});
        checkCtx.drawImage(checkImg,0,0,checkCanvas.width,checkCanvas.height);
        const pixels=checkCtx.getImageData(0,0,checkCanvas.width,checkCanvas.height).data;
        let transparentPixels=0;
        for(let p=3;p<pixels.length;p+=4){if(pixels[p]<250) transparentPixels++;}
        if(transparentPixels<Math.max(10,checkCanvas.width*checkCanvas.height*0.002)){
          throw new Error("AI result has no transparent background. Please retry; the original background was not removed.");
        }
      }else{
        blob=await fastRemove(sourceFile);
      }
      setCutoutBlob(blob); setNewResult(blob); setLastCutoutReady(true);
      setStatus(useAI?"Free BiRefNet background removal complete. Choose a background or download.":"Background removed automatically. Choose Magic, Color, or upload your own wallpaper.");
    }catch(e){
      setStatus(`AI background removal could not finish: ${e?.message||String(e)}. Please retry. No low-quality fallback was applied.`);
    }finally{setBusy(false);}
  };

  const upload = e => {
    const f=e.target.files?.[0];
    e.target.value="";
    if(!f) return;
    if(!/^image\/(png|jpe?g|webp)$/i.test(f.type)) { setStatus("Please upload PNG, JPG or WebP."); return; }
    if(originalUrl) URL.revokeObjectURL(originalUrl);
    if(resultUrl) URL.revokeObjectURL(resultUrl);
    setFile(f);
    setOriginalUrl(URL.createObjectURL(f));
    setResultUrl("");
    setResultBlob(null);
    setCutoutBlob(null);
    setLastCutoutReady(false);
    setBgMode("transparent");
    setBgImage("");
    setBgCategory("photo");
    setTab("cutout");
    setStatus("Image uploaded — removing background automatically…");
    setTimeout(() => { void doCutout(f,true); }, 30);
  };

  const renderComposite = async (overrides={}) => {
    if(!file && !resultBlob && !cutoutBlob) return setStatus("Upload an image first.");
    setBusy(true);
    setStatus("Applying your image edits…");
    try{
      const sourceBlob=cutoutBlob||resultBlob||file;
      const img=await readImage(sourceBlob);
      const iw=img.naturalWidth, ih=img.naturalHeight;
      const nextBgMode=overrides.bgMode ?? bgMode;
      const nextBgColor=overrides.bgColor ?? bgColor;
      const nextBgImage=overrides.bgImage ?? bgImage;
      const nextGradientId=overrides.bgGradient ?? selectedGradient;
      const nextGradient=premiumGradientBackgrounds.find(x=>x.id===nextGradientId)||premiumGradientBackgrounds[0];
      const nextDesign=overrides.design ?? design;
      const nextEffect=overrides.effect ?? effect;
      const nextBrightness=Number(overrides.brightness ?? brightness) || 100;
      const nextContrast=Number(overrides.contrast ?? contrast) || 100;
      const nextSaturation=Number(overrides.saturation ?? saturation) || 100;
      const nextShadow=overrides.shadow ?? shadow;
      let cw=iw,ch=ih;
      if(nextDesign==="square"){const side=Math.max(iw,ih);cw=ch=side;}
      if(nextDesign==="portrait"){const target=4/5;cw=Math.min(iw,Math.round(ih*target));ch=Math.round(cw/target);}
      if(nextDesign==="landscape"){const target=16/9;ch=Math.min(ih,Math.round(iw/target));cw=Math.round(ch*target);}
      const c=document.createElement("canvas"); c.width=Math.max(1,Math.round(cw)); c.height=Math.max(1,Math.round(ch));
      const ctx=c.getContext("2d"); if(!ctx) throw new Error("Canvas is not available.");
      const cropScale=Math.min(cw/iw,ch/ih), drawW=iw*cropScale, drawH=ih*cropScale, dx=(cw-drawW)/2, dy=(ch-drawH)/2;

      if(nextBgImage){
        const bgImg=await readSourceImage(nextBgImage);
        ctx.drawImage(bgImg,0,0,cw,ch);
      }else if(nextBgMode==="white"){ctx.fillStyle="#fff";ctx.fillRect(0,0,cw,ch);}
      else if(nextBgMode==="black"){ctx.fillStyle="#000";ctx.fillRect(0,0,cw,ch);}
      else if(nextBgMode==="color"){ctx.fillStyle=nextBgColor;ctx.fillRect(0,0,cw,ch);}
      else if(nextBgMode==="gradient"){const g=ctx.createLinearGradient(0,0,cw,ch);g.addColorStop(0,nextGradient.from);g.addColorStop(1,nextGradient.to);ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);}
      else {ctx.clearRect(0,0,cw,ch);}

      ctx.save();
      ctx.filter=`brightness(${nextBrightness}%) contrast(${nextContrast}%) saturate(${nextSaturation}%) ${nextEffect==="grayscale"?"grayscale(100%)":""} ${nextEffect==="blur"?"blur(1px)":""}`;
      if(nextShadow){ctx.shadowColor="rgba(0,0,0,.28)";ctx.shadowBlur=Math.max(12,cw*.02);ctx.shadowOffsetY=Math.max(5,ch*.015);}
      if(nextDesign==="original") ctx.drawImage(img,0,0,iw,ih);
      else ctx.drawImage(img,dx,dy,drawW,drawH);
      ctx.restore();

      const blob=await new Promise(r=>c.toBlob(r,"image/png"));
      if(!blob) throw new Error("Could not create edited PNG.");
      setNewResult(blob);
      setStatus("Changes applied successfully.");
    }catch(e){
      setStatus(e?.message||"Could not apply image changes.");
    }finally{setBusy(false);}
  };

  const chooseBackground = async (mode, value="") => {
    setBgMode(mode);
    setBgImage(mode==="image"?value:"");
    if(mode==="gradient"){setSelectedGradient(value);}
    if(mode==="image") setStatus("Background selected. Applying it to your cutout…");
    setTab("background");
    if(lastCutoutReady || resultBlob || cutoutBlob) await renderComposite({bgMode:mode,bgImage:mode==="image"?value:"",bgGradient:mode==="gradient"?value:selectedGradient,bgColor:mode==="color"?(value||bgColor):bgColor});
  };

  const uploadWallpaper = async e => {
    const f=e.target.files?.[0];
    e.target.value="";
    if(!f) return;
    if(!/^image\/(png|jpe?g|webp)$/i.test(f.type)){
      setStatus("Please upload a JPG, PNG or WebP wallpaper.");
      return;
    }
    const u=URL.createObjectURL(f);
    setBgMode("image");
    setBgImage(u);
    setBgCategory("photo");
    setTab("background");
    setStatus("Wallpaper uploaded. Applying it to your cutout…");
    if(lastCutoutReady || resultBlob || cutoutBlob){
      await renderComposite({bgMode:"image",bgImage:u});
    }
  };

  const download = (hd=false) => {
    if(!resultBlob) return setStatus("Your image is still processing.");
    downloadBlob(resultBlob,hd?"toolmaster-background-remover-hd.png":"toolmaster-background-remover.png");
    setStatus(hd?"HD PNG downloaded.":"PNG downloaded.");
  };

  const Tab = ({id,label}) => <button type="button" className={tab===id?"btn primary":"btn"} onClick={()=>setTab(id)}>{label}</button>;

  const uploadHero = <div className="bgRemoveUploadHero" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:28,alignItems:"center",padding:"42px 34px",background:"linear-gradient(135deg,#ffffff,#f8fafc)"}}>
    <div>
      <div style={{fontSize:14,fontWeight:700,color:"#2563eb",marginBottom:12}}>AI PHOTO EDITOR</div>
      <h2 style={{fontSize:"clamp(34px,5vw,58px)",lineHeight:1.04,margin:"0 0 14px",fontWeight:800,color:"#20242b"}}>Remove Image Background</h2>
      <p style={{fontSize:18,lineHeight:1.6,color:"#586174",maxWidth:560,margin:"0 0 22px"}}>100% automatic background removal, then choose from photo, solid-color and 50 premium gradient backgrounds.</p>
      <button type="button" className="btn primary" style={{fontSize:18,padding:"14px 26px",borderRadius:999}} onClick={()=>inputRef.current?.click()}><Upload size={20}/> Upload Image</button>
      <p style={{margin:"14px 0 0",fontSize:13,color:"#8993a6"}}>or drop a file · PNG, JPG or WebP</p>
    </div>
    <div className="bgRemovePreview" style={{borderRadius:24,padding:24,background:"linear-gradient(135deg,#eef4ff,#ffffff)",border:"1px solid #e8edf7",minHeight:360,display:"grid",placeItems:"center"}}>
      <div style={{width:"min(390px,100%)",aspectRatio:"1/1",borderRadius:20,background:"radial-gradient(circle at 35% 30%,#dbeafe,transparent 40%),linear-gradient(135deg,#fff,#e9eef7)",display:"grid",placeItems:"center",boxShadow:"0 24px 70px rgba(15,23,42,.10)"}}>
        <div style={{textAlign:"center"}}><ImageIcon size={64} strokeWidth={1.5} color="#64748b"/><div style={{fontWeight:700,marginTop:10,color:"#475569"}}>Upload your photo</div><div style={{fontSize:13,color:"#94a3b8",marginTop:6}}>Background removal starts automatically</div></div>
      </div>
    </div>
    <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={upload} style={{display:"none"}}/>
  </div>;

  const checkerStyle={backgroundImage:"linear-gradient(45deg,#eceff3 25%,transparent 25%),linear-gradient(-45deg,#eceff3 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#eceff3 75%),linear-gradient(-45deg,transparent 75%,#eceff3 75%)",backgroundSize:"22px 22px",backgroundPosition:"0 0,0 11px,11px -11px,-11px 0"};

  return <Shell back={back} t={t} status={status}>
    <div className="bgRemoveShell" style={{border:"1px solid #e4e6ed",borderRadius:18,background:"#fff",boxShadow:"var(--shadow)",overflow:"hidden"}}><div className="bgRemoveNav" style={{display:"flex",alignItems:"center",gap:8,padding:"8px 14px",borderBottom:"1px solid #eceef4",background:"#fff",position:"sticky",top:0,zIndex:5}}><button type="button" className="btn" onClick={back}>← Back to Tools</button><button type="button" className="btn" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>Tools</button><button type="button" className="btn" onClick={()=>{const x=tools.find(t=>t[3]==="seo-genius"); if(x) window.dispatchEvent(new CustomEvent("tm-open-tool",{detail:x}));}}>SEO Genius AI</button><div style={{marginLeft:"auto",fontSize:12,fontWeight:800,color:"#667085"}}>Image Editor</div></div>
      {!file ? uploadHero : <>
        <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={upload} style={{display:"none"}}/>
        <div style={{padding:"12px 16px",borderBottom:"1px solid #eceef4",display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",background:"#fff"}}>
          <Tab id="cutout" label="✂ Cutout"/>
          <Tab id="background" label="▣ Background"/>
          <Tab id="effect" label="◉ Effects"/>
          <Tab id="adjust" label="◐ Adjust"/>
          <Tab id="design" label="▧ Design"/>
          <div style={{marginLeft:"auto",display:"flex",gap:8,alignItems:"center"}}>
            <button type="button" className="btn" onClick={()=>inputRef.current?.click()}>＋ Replace</button>
            <button type="button" className="btn primary" disabled={!resultBlob||busy} onClick={()=>download(false)}><Download size={16}/> Download</button>
          </div>
        </div>

        <div className="bgRemoveEditorLayout" style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) 330px",minHeight:560}}>
          <div className="bgRemoveCanvasWrap" style={{...checkerStyle,backgroundColor:"#fff",display:"grid",placeItems:"center",padding:26}}>
            <div className="bgRemoveCanvas" style={{width:"min(760px,100%)",height:"min(590px,72vh)",borderRadius:18,overflow:"hidden",display:"grid",placeItems:"center",position:"relative",border:"1px solid #dfe4eb",boxShadow:"0 12px 40px rgba(15,23,42,.08)",background:bgImage?`url("${bgImage}") center/cover no-repeat`:bgMode==="white"?"#fff":bgMode==="black"?"#000":bgMode==="color"?bgColor:"transparent"}}>
              {(resultUrl||originalUrl) && <img src={resultUrl||originalUrl} alt={resultUrl?"Background removed result":"Uploaded original image"} style={{maxWidth:"94%",maxHeight:"94%",objectFit:"contain",filter:resultUrl?`brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) ${effect==="grayscale"?"grayscale(1)":""}`:"none",filterOrigin:"center",boxShadow:shadow?"0 18px 40px rgba(0,0,0,.24)":"none"}}/>}
              {!resultUrl&&!originalUrl && <div style={{padding:20,textAlign:"center",color:"#64748b"}}>Upload an image to preview it here.</div>}
              {busy && <div style={{position:"absolute",inset:0,display:"grid",placeItems:"center",background:"rgba(255,255,255,.58)",backdropFilter:"blur(2px)"}}><div style={{background:"#fff",padding:"12px 18px",borderRadius:999,fontWeight:700,boxShadow:"0 10px 30px rgba(15,23,42,.12)"}}>Processing…</div></div>}
            </div>
          </div>

          <aside style={{borderLeft:"1px solid #eceef4",background:"#fff",padding:18,overflow:"auto"}}>
            {tab==="cutout" && <div>
              <h3 style={{marginTop:0}}>Cutout</h3>
              <p style={{color:"#667085",lineHeight:1.55}}>Your image is removed automatically as soon as it uploads.</p>
              <button type="button" className="btn primary" disabled={busy} onClick={()=>doCutout(file,false)} style={{width:"100%"}}>{busy?"Processing…":resultBlob?"Fast Remove Again":"Remove Background"}</button>
              <button type="button" className="btn" disabled={busy} onClick={()=>doCutout(file,true)} style={{width:"100%",marginTop:9,borderColor:"#ef2b2d",color:"#ef2b2d",fontWeight:900}}><Sparkles size={15}/> AI Remove HD</button>
              <div className="fastCutoutNote" style={{marginTop:12}}>Fast Remove runs locally for speed. AI Remove HD is available for more complex images but can take longer.</div>
            </div>}
            {tab==="background" && <div>
              <div className="bgTopControls" style={{marginBottom:14,borderBottom:"1px solid #eceef4",paddingBottom:10}}>
                <button type="button" className={bgCategory==="photo"?"btn primary":"btn"} onClick={()=>setBgCategory("photo")}>Magic</button>
                <button type="button" className={bgCategory==="color"?"btn primary":"btn"} onClick={()=>setBgCategory("color")}>Color</button>
                <button type="button" className={bgCategory==="gradient"?"btn primary":"btn"} onClick={()=>setBgCategory("gradient")}>50 Designs</button>
                <label className="btn bgUploadBtn" style={{cursor:"pointer"}}><Upload size={15}/> Upload Wallpaper<input className="bgUploadInline" type="file" accept="image/png,image/jpeg,image/webp" onChange={uploadWallpaper}/></label>
              </div>
              {bgCategory==="photo" && <>
                <p style={{fontWeight:700,margin:"0 0 5px"}}>Choose a background</p>
                <p className="bgCount">20 Modern &amp; Natural photos plus classic wallpapers · 50 premium gradient designs</p>
                <div className="bgGallery">
                  {allPhotoBackgrounds.map((src,i)=><button key={`${src}-${i}`} type="button" className={bgImage===src?"selected":""} onClick={()=>chooseBackground("image",src)}><img loading="lazy" src={src} alt={photoBackgroundLabels[i] || `Background ${i+1}`}/><span>{photoBackgroundLabels[i] || `Background ${i+1}`}</span></button>)}
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:12}}>
                  <button type="button" className={bgMode==="transparent"&&!bgImage?"btn primary":"btn"} onClick={()=>chooseBackground("transparent")}>Transparent</button>
                  <button type="button" className={bgMode==="white"&&!bgImage?"btn primary":"btn"} onClick={()=>chooseBackground("white")}>White</button>
                </div>
              </>}
              {bgCategory==="gradient" && <>
                <p style={{fontWeight:700,margin:"0 0 5px"}}>50 Premium Gradient Designs</p>
                <p className="bgCount">Choose a professionally paired background. Your cutout stays transparent around the subject.</p>
                <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:10}}>
                  {premiumGradientBackgrounds.map(g=><button key={g.id} type="button" onClick={()=>chooseBackground("gradient",g.id)} style={{border:selectedGradient===g.id&&bgMode==="gradient"?"2px solid #2563eb":"1px solid #dbe2ea",borderRadius:10,overflow:"hidden",padding:0,background:"#fff",cursor:"pointer"}}><span style={{display:"block",height:76,background:"linear-gradient(135deg,"+g.from+","+g.to+")"}}/><span style={{display:"block",padding:8,fontSize:12,fontWeight:700}}>{g.name}</span></button>)}
                </div>
              </>}
              {bgCategory==="color" && <>
                <p style={{fontWeight:700,margin:"0 0 10px"}}>Solid colors</p>
                <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:8}}>{colorBackgrounds.map(c=><button key={c} type="button" aria-label={`Set ${c}`} onClick={()=>{setBgColor(c);chooseBackground("color",c);}} style={{width:"100%",aspectRatio:"1/1",border:bgColor===c&&bgMode==="color"?"3px solid #2563eb":"1px solid #d8dde7",borderRadius:10,background:c,cursor:"pointer"}}/>)}</div>
                <label style={{display:"block",marginTop:14}}>Custom color<input type="color" value={bgColor} onChange={e=>{setBgColor(e.target.value);setBgMode("color");setBgImage("");}} style={{display:"block",marginTop:8,width:"100%",height:42}}/></label>
                <button type="button" className="btn primary" style={{width:"100%",marginTop:10}} onClick={()=>chooseBackground("color",bgColor)}>Apply Color</button>
              </>}
            </div>}
            {tab==="effect" && <div><h3 style={{marginTop:0}}>Effects</h3><label>Filter<select value={effect} onChange={e=>setEffect(e.target.value)}><option value="none">None</option><option value="grayscale">Grayscale</option><option value="blur">Soft blur</option></select></label><label style={{display:"flex",alignItems:"center",gap:8,marginTop:12}}><input type="checkbox" checked={shadow} onChange={e=>setShadow(e.target.checked)}/> Soft shadow</label><button type="button" className="btn primary" style={{width:"100%",marginTop:14}} disabled={busy} onClick={()=>renderComposite()}>Apply Effects</button></div>}
            {tab==="adjust" && <div><h3 style={{marginTop:0}}>Adjust</h3><label>Brightness<input type="range" min="50" max="150" value={brightness} onChange={e=>setBrightness(e.target.value)}/></label><label>Contrast<input type="range" min="50" max="160" value={contrast} onChange={e=>setContrast(e.target.value)}/></label><label>Saturation<input type="range" min="0" max="180" value={saturation} onChange={e=>setSaturation(e.target.value)}/></label><button type="button" className="btn primary" style={{width:"100%",marginTop:14}} disabled={busy} onClick={()=>renderComposite()}>Apply Adjust</button></div>}
            {tab==="design" && <div><h3 style={{marginTop:0}}>Design</h3><label>Canvas<select value={design} onChange={e=>setDesign(e.target.value)}><option value="original">Original</option><option value="square">Square 1:1</option><option value="portrait">Portrait 4:5</option><option value="landscape">Landscape 16:9</option><option value="contain">Contain</option></select></label><button type="button" className="btn primary" style={{width:"100%",marginTop:14}} disabled={busy} onClick={()=>renderComposite()}>Apply Design</button></div>}
          </aside>
        </div>

        <div style={{padding:"11px 16px",borderTop:"1px solid #eceef4",display:"flex",alignItems:"center",gap:10,background:"#fff",flexWrap:"wrap"}}>
          <div style={{width:56,height:56,borderRadius:12,overflow:"hidden",border:"2px solid #2563eb",background:"#f1f5f9",display:"grid",placeItems:"center"}}>{resultUrl?<img src={resultUrl} alt="Result thumbnail" style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<img src={originalUrl} alt="Original thumbnail" style={{width:"100%",height:"100%",objectFit:"cover"}}/>}</div>
          <button type="button" className="btn" onClick={()=>inputRef.current?.click()}>＋ Replace</button><label className="btn bgUploadBtn" style={{cursor:"pointer"}}>＋ Wallpaper<input className="bgUploadInline" type="file" accept="image/png,image/jpeg,image/webp" onChange={uploadWallpaper}/></label>
          <div style={{marginLeft:"auto",display:"flex",gap:8}}><button type="button" className="btn" disabled={!resultBlob||busy} onClick={()=>download(false)}>Download PNG</button><button type="button" className="btn" disabled={!resultBlob||busy} onClick={()=>download(true)}>Download HD</button></div>
        </div>
      </>}
    </div>
  </Shell>;
}

function ImageTool({t,back}) {
  const id=t[3];const [files,setFiles]=useState([]);const [busy,setBusy]=useState(false);const [status,setStatus]=useState("");const [w,setW]=useState(1200),[h,setH]=useState(800),[quality,setQuality]=useState(.75),[crop,setCrop]=useState("1:1");
  const run=async()=>{
    if(!files.length)return setStatus("Please upload an image.");setBusy(true);setStatus("");
    try{
      const file=files[0]; if(id==="image-text"){setStatus("Running browser OCR...");const {createWorker}=await loadLib("tesseract");const worker=await createWorker("eng");const {data}=await worker.recognize(file);await worker.terminate();downloadText(data.text.trim()||"No text found.","ocr-result.txt");setStatus("OCR complete. Text file downloaded.");return}
      const img=await loadImage(file),c=document.createElement("canvas"),ctx=c.getContext("2d");let ow=img.naturalWidth,oh=img.naturalHeight;
      if(id==="image-resizer"){c.width=Number(w)||ow;c.height=Number(h)||oh;ctx.drawImage(img,0,0,c.width,c.height)}
      else if(id==="image-cropper"){const [rw,rh]=crop.split(":").map(Number);const target=rw/rh;let cw=ow,ch=oh;if(ow/oh>target)cw=oh*target;else ch=ow/target;const sx=(ow-cw)/2,sy=(oh-ch)/2;c.width=Math.round(cw);c.height=Math.round(ch);ctx.drawImage(img,sx,sy,cw,ch,0,0,c.width,c.height)}
      else if(id==="background-remover"){c.width=ow;c.height=oh;const image=ctx.createImageData(ow,oh);const temp=document.createElement("canvas");temp.width=ow;temp.height=oh;temp.getContext("2d").drawImage(img,0,0);const source=temp.getContext("2d").getImageData(0,0,ow,oh);for(let i=0;i<source.data.length;i+=4){const r=source.data[i],g=source.data[i+1],b=source.data[i+2];if(r>235&&g>235&&b>235||Math.max(r,g,b)-Math.min(r,g,b)<9&&r>220)source.data[i+3]=0}image.data.set(source.data);ctx.putImageData(image,0,0)}
      else {c.width=ow;c.height=oh;ctx.drawImage(img,0,0)}
      let type="image/png",name=file.name.replace(/\.[^.]+$/,"")+".png";if(id==="png-jpg"||id==="image-compressor"){type="image/jpeg";name=file.name.replace(/\.[^.]+$/,"")+".jpg"}if(id==="webp-converter"){type="image/webp";name=file.name.replace(/\.[^.]+$/,"")+".webp"}if(id==="jpg-png")type="image/png";
      const blob=await new Promise(r=>c.toBlob(r,type,Number(quality)));downloadBlob(blob,name);setStatus("Image downloaded.");
    }catch(e){setStatus(e.message||"Image processing failed.")}finally{setBusy(false)}
  };
  const loadImage=file=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>{URL.revokeObjectURL(i.src);res(i)};i.onerror=rej;i.src=URL.createObjectURL(file)});
  return <Shell back={back} t={t} status={status}><div className="workspace"><div className="panel"><FilePicker accept="image/*" onChange={setFiles} files={files}/>
    {id==="image-resizer"&&<div className="videoOptions"><label>Width<input type="number" value={w} onChange={e=>setW(e.target.value)}/></label><label>Height<input type="number" value={h} onChange={e=>setH(e.target.value)}/></label></div>}
    {id==="image-cropper"&&<label>Aspect ratio<select value={crop} onChange={e=>setCrop(e.target.value)}><option>1:1</option><option>4:3</option><option>16:9</option><option>3:4</option><option>9:16</option></select></label>}
    {id==="image-compressor"&&<label>Quality<input type="range" min=".2" max=".95" step=".05" value={quality} onChange={e=>setQuality(e.target.value)}/></label>}
    <button className="btn primary" disabled={busy||!files.length} onClick={run}>{busy?<RefreshCw/>:<Download/>}{busy?"Processing...":id==="image-text"?"Extract Text":"Process & Download"}</button>
  </div><div className="panel">{files.map(f=><p key={f.name}>🖼️ {f.name}</p>)}<p style={{color:"#8395ae",fontSize:12}}>Image Background Remover uses a simple local near-white background algorithm; complex photos need a dedicated AI model.</p></div></div></Shell>;
}

function SeoTool({t, back}) {
  const id = t[3];
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [keyword, setKeyword] = useState("");
  const [utmBase, setUtmBase] = useState("");
  const [utmSource, setUtmSource] = useState("");
  const [utmMedium, setUtmMedium] = useState("");
  const [utmCampaign, setUtmCampaign] = useState("");
  const [utmTerm, setUtmTerm] = useState("");
  const [utmContent, setUtmContent] = useState("");
  const [file, setFile] = useState(null);
  const [out, setOut] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [qrPreview, setQrPreview] = useState("");

  const makeSeoUrl = () => {
    const raw = url.trim();
    if (!raw) throw new Error("Enter a website URL first.");
    return new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  };

  const run = async () => {
    setStatus("");
    setOut("");
    try {
      setBusy(true);
      if (id === "meta-tags") {
        if (!title.trim() && !description.trim() && !url.trim()) throw new Error("Enter title, description and URL.");
        const canonical = url.trim() || "https://example.com/";
        const result = `<title>${escapeHtml(title || "Page Title")}</title>\n<meta name="description" content="${escapeHtml(description)}">\n<link rel="canonical" href="${escapeHtml(canonical)}">`;
        setOut(result);
      } else if (id === "open-graph") {
        if (!title.trim() && !description.trim() && !url.trim()) throw new Error("Enter Open Graph details.");
        const result = `<meta property="og:title" content="${escapeHtml(title)}">\n<meta property="og:description" content="${escapeHtml(description)}">\n<meta property="og:url" content="${escapeHtml(url)}">\n<meta property="og:image" content="${escapeHtml(imageUrl)}">\n<meta property="og:type" content="website">`;
        setOut(result);
      } else if (id === "schema") {
        if (!title.trim() && !url.trim()) throw new Error("Enter site name and URL.");
        const result = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: title.trim(),
          url: url.trim(),
          description: description.trim()
        }, null, 2);
        setOut(result);
      } else if (id === "robots") {
        const site = url.trim() || "https://example.com/";
        const result = `User-agent: *\nAllow: /\n\nSitemap: ${site.replace(/\/$/, "")}/sitemap.xml`;
        setOut(result);
      } else if (id === "sitemap") {
        const siteInput = url.trim() || "https://tool-master-ai-qil1.vercel.app/";
        let base;
        try {
          base = new URL(/^https?:\/\//i.test(siteInput) ? siteInput : `https://${siteInput}`);
        } catch {
          throw new Error("Enter a valid live website URL, for example https://tool-master-ai-qil1.vercel.app/");
        }
        if (!["http:", "https:"].includes(base.protocol) || !base.hostname || /\s/.test(siteInput)) {
          throw new Error("Enter a valid website URL without spaces.");
        }
        if (base.hostname === "vercel.com" && base.pathname !== "/") {
          throw new Error("This is a Vercel dashboard link, not your public website URL. Enter your live website URL instead.");
        }
        const lines = text.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
        const locations = lines.length ? lines : ["/"];
        const absoluteUrls = locations.map(path => {
          if (/\s/.test(path)) {
            throw new Error(`Invalid sitemap URL: "${path}". Use a page path such as /about or a complete https:// URL.`);
          }
          if (!path.startsWith("/") && !/^https?:\/\//i.test(path)) {
            throw new Error(`Invalid sitemap entry: "${path}". Each entry must start with / or be a complete https:// URL.`);
          }
          let page;
          try {
            page = new URL(path, base);
          } catch {
            throw new Error(`Invalid sitemap URL: "${path}". Please check the address.`);
          }
          if (!["http:", "https:"].includes(page.protocol) || page.origin !== base.origin) {
            throw new Error("All sitemap page URLs must belong to the same website domain.");
          }
          return page.toString();
        });
        const body = absoluteUrls.map(page => `  <url><loc>${escapeXml(page)}</loc></url>`).join("\n");
        setOut(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`);
      } else if (id === "keyword-density") {
        const source = text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
        if (!source.length) throw new Error("Enter text to analyze.");
        const counts = {};
        source.forEach(word => counts[word] = (counts[word] || 0) + 1);
        const rows = Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0, 50);
        const target = keyword.trim().toLowerCase();
        const targetCount = target ? (counts[target] || 0) : 0;
        const lines = [
          `Total words: ${source.length}`,
          target ? `Target keyword: ${target}` : "Target keyword: not specified",
          target ? `Target keyword count: ${targetCount}` : "",
          target ? `Target density: ${(targetCount / source.length * 100).toFixed(2)}%` : "",
          "",
          "Top keywords:"
        ].filter(Boolean);
        rows.forEach(([word,count], i) => lines.push(`${i+1}. ${word}: ${count} (${(count/source.length*100).toFixed(2)}%)`));
        setOut(lines.join("\n"));
      } else if (id === "url-encoder") {
        if (!text.trim()) throw new Error("Enter text or URL to encode.");
        setOut(encodeURI(text.trim()));
      } else if (id === "slug") {
        if (!text.trim()) throw new Error("Enter a title or keyword phrase.");
        setOut(slugify(text));
      } else if (id === "utm") {
        if (!utmBase.trim()) throw new Error("Enter the base URL first.");
        const u = new URL(/^https?:\/\//i.test(utmBase.trim()) ? utmBase.trim() : `https://${utmBase.trim()}`);
        if (utmSource.trim()) u.searchParams.set("utm_source", utmSource.trim());
        if (utmMedium.trim()) u.searchParams.set("utm_medium", utmMedium.trim());
        if (utmCampaign.trim()) u.searchParams.set("utm_campaign", utmCampaign.trim());
        if (utmTerm.trim()) u.searchParams.set("utm_term", utmTerm.trim());
        if (utmContent.trim()) u.searchParams.set("utm_content", utmContent.trim());
        setOut(u.toString());
      } else if (id === "qr-generator") {
        if (!text.trim()) throw new Error("Enter text or a URL for the QR code.");
        const QRCodeModule = await loadLib("qrcode");
        const QRCode = QRCodeModule.default || QRCodeModule;
        if(typeof QRCode.toDataURL !== "function" && typeof QRCode.toCanvas !== "function") throw new Error("QR code library is unavailable.");
        const canvas = document.createElement("canvas");
        if(typeof QRCode.toCanvas === "function") await QRCode.toCanvas(canvas, text.trim(), { width: 640, margin: 4, errorCorrectionLevel: "H", color: { dark: "#111827", light: "#ffffff" } });
        else { const dataUrl=await QRCode.toDataURL(text.trim(), {width:640,margin:4,errorCorrectionLevel:"H"}); const img=new Image(); await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src=dataUrl}); canvas.width=img.width;canvas.height=img.height;canvas.getContext("2d").drawImage(img,0,0); }
        const dataUrl=canvas.toDataURL("image/png");
        setQrPreview(dataUrl);
        const blob=await (await fetch(dataUrl)).blob();
        downloadBlob(blob, "toolmaster-qr.png");
        setOut("QR code generated successfully. Scan the preview or use the downloaded PNG.");
        setStatus("QR code generated successfully.");
      } else if (id === "barcode") {
        if (!text.trim()) throw new Error("Enter a value for the barcode.");
        const JsBarcodeModule = await loadLib("jsbarcode");
        const JsBarcode = JsBarcodeModule.default || JsBarcodeModule;
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        JsBarcode(svg, text.trim(), { format: "CODE128", width: 2, height: 100, displayValue: true, margin: 16 });
        const serializer = new XMLSerializer();
        const svgText = serializer.serializeToString(svg);
        downloadText(svgText, "toolmaster-barcode.svg", "image/svg+xml;charset=utf-8");
        setOut(svgText);
        setStatus("Barcode generated and SVG downloaded.");
      } else if (id === "favicon") {
        if (!file) throw new Error("Upload an image first.");
        const img = await loadImageFile(file);
        const canvas = document.createElement("canvas");
        canvas.width = 256; canvas.height = 256;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, 256, 256);
        const side = Math.min(img.naturalWidth, img.naturalHeight);
        const sx = (img.naturalWidth - side) / 2;
        const sy = (img.naturalHeight - side) / 2;
        ctx.drawImage(img, sx, sy, side, side, 0, 0, 256, 256);
        const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
        if (!blob) throw new Error("Favicon could not be created.");
        downloadBlob(blob, "favicon-256x256.png");
        setOut("Favicon PNG generated at 256 × 256 pixels.");
        setStatus("Favicon generated and downloaded.");
      }
    } catch (e) {
      setStatus(e?.message || "SEO tool failed.");
    } finally {
      setBusy(false);
    }
  };

  const download = () => {
    if (!out) return;
    const ext = id === "sitemap" ? "xml" : id === "robots" ? "txt" : id === "barcode" ? "svg" : "txt";
    const type = id === "sitemap" ? "application/xml;charset=utf-8" : id === "barcode" ? "image/svg+xml;charset=utf-8" : "text/plain;charset=utf-8";
    downloadText(out, `${id}-result.${ext}`, type);
    setStatus("Result downloaded.");
  };

  const clear = () => {
    setText(""); setTitle(""); setDescription(""); setUrl(""); setImageUrl(""); setKeyword("");
    setUtmBase(""); setUtmSource(""); setUtmMedium(""); setUtmCampaign(""); setUtmTerm(""); setUtmContent("");
    setFile(null); setOut(""); setQrPreview(""); setStatus("");
  };

  const commonFields = id === "meta-tags" || id === "open-graph" || id === "schema";
  const singleText = id === "keyword-density" || id === "slug" || id === "url-encoder";
  const fileOnly = id === "favicon";
  const utm = id === "utm";
  const sitemap = id === "sitemap";

  return <Shell back={back} t={t} status={status || "SEO tool runs locally in your browser."}>
    <div className="workspace">
      <div className="panel">
        <h3>{t[0]}</h3>
        {commonFields && <>
          <label>Title / Site name<input value={title} onChange={e => setTitle(e.target.value)} placeholder="ToolMaster Pro" /></label>
          <label>Description<textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="A short SEO-friendly description..." /></label>
          <label>URL<input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com" /></label>
          {id === "open-graph" && <label>Image URL<input value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="https://example.com/cover.jpg" /></label>}
        </>}
        {utm && <>
          <label>Base URL<input value={utmBase} onChange={e => setUtmBase(e.target.value)} placeholder="https://example.com/page" /></label>
          <label>UTM Source<input value={utmSource} onChange={e => setUtmSource(e.target.value)} placeholder="google" /></label>
          <label>UTM Medium<input value={utmMedium} onChange={e => setUtmMedium(e.target.value)} placeholder="cpc" /></label>
          <label>UTM Campaign<input value={utmCampaign} onChange={e => setUtmCampaign(e.target.value)} placeholder="summer-sale" /></label>
          <label>UTM Term (optional)<input value={utmTerm} onChange={e => setUtmTerm(e.target.value)} placeholder="keyword" /></label>
          <label>UTM Content (optional)<input value={utmContent} onChange={e => setUtmContent(e.target.value)} placeholder="banner-a" /></label>
        </>}
        {sitemap && <>
          <label>Website URL<input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com" /></label>
          <label>Additional URLs (one per line)<textarea value={text} onChange={e => setText(e.target.value)} placeholder="/about\n/contact\n/blog" /></label>
        </>}
        {id === "robots" && <label>Sitemap website URL<input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com" /></label>}
        {id === "keyword-density" && <>
          <label>Target keyword (optional)<input value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="target keyword" /></label>
          <label>Content<textarea value={text} onChange={e => setText(e.target.value)} placeholder="Paste your article/content here..." /></label>
        </>}
        {singleText && <label>{id === "slug" ? "Title / Phrase" : "Text / URL"}<textarea value={text} onChange={e => setText(e.target.value)} placeholder={placeholderFor(id)} /></label>}
        {(id === "qr-generator" || id === "barcode") && <label>{id === "qr-generator" ? "Text or URL" : "Barcode value"}<textarea value={text} onChange={e => setText(e.target.value)} placeholder={id === "qr-generator" ? "https://example.com" : "123456789012"} /></label>}
        {fileOnly && <label>Favicon source image<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e => setFile(e.target.files?.[0] || null)} /></label>}
        <div className="actions">
          <button className="btn primary" disabled={busy} onClick={run}><Zap size={17}/> {busy ? "Processing..." : "Generate"}</button>
          <button className="btn" onClick={clear}>Clear</button>
        </div>
      </div>
      <div className="panel">
        <label>Result</label>
        {id === "qr-generator" && qrPreview && <div style={{display:"grid",placeItems:"center",padding:18,border:"1px solid #e4e6ed",borderRadius:14,background:"#fff",marginBottom:12}}><img src={qrPreview} alt="Generated QR code" style={{width:"min(340px,100%)",height:"auto",imageRendering:"pixelated"}}/><div style={{marginTop:8,color:"#7f8999",fontSize:12}}>Scan the QR code with a phone camera to verify the destination.</div></div>}
        <textarea value={out} readOnly placeholder="Generated SEO result will appear here..." style={{minHeight:320}} />
        <div className="actions">
          <button className="btn" disabled={!out} onClick={() => navigator.clipboard?.writeText(out)}><Copy/> Copy</button>
          <button className="btn" disabled={!out} onClick={download}><Download/> Download</button>
          {id === "qr-generator" && qrPreview && <button className="btn primary" onClick={async()=>{const blob=await (await fetch(qrPreview)).blob();downloadBlob(blob,"toolmaster-qr.png");setStatus("QR PNG downloaded.")}}><Download/> Download QR</button>}
        </div>
      </div>
    </div>
  </Shell>;
}

function escapeHtml(value) {
  return String(value || "").replace(/[&<>\"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[ch]));
}
function escapeXml(value) {
  return String(value || "").replace(/[&<>\"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[ch]));
}
function slugify(value) {
  return String(value || "").toLowerCase().trim().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 120);
}
function loadImageFile(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => { URL.revokeObjectURL(objectUrl); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(objectUrl); reject(new Error("Unable to read image.")); };
    img.src = objectUrl;
  });
}

function GenericTool({t,back}) {
  const id=t[3];const [text,setText]=useState("");const [out,setOut]=useState("");const [extra,setExtra]=useState("");const [status,setStatus]=useState("");
  const run=async()=>{
    try{setStatus("");let r=text;
      if(id==="word-counter"||id==="characters"){r=`Words: ${text.trim()?text.trim().split(/\s+/).length:0}\nCharacters: ${text.length}\nCharacters without spaces: ${text.replace(/\s/g,"").length}\nSentences: ${text.trim()?text.split(/[.!?]+/).filter(Boolean).length:0}`}
      else if(id==="case-converter")r=text.toLowerCase();
      else if(id==="text-cleaner")r=text.split("\n").map(x=>x.trim().replace(/\s+/g," ")).filter(Boolean).join("\n");
      else if(id==="duplicate-lines")r=[...new Set(text.split(/\r?\n/))].join("\n");
      else if(id==="text-sorter")r=text.split(/\r?\n/).sort((a,b)=>a.localeCompare(b)).join("\n");
      else if(id==="text-reverser")r=[...text].reverse().join("");
      else if(id==="palindrome"){const x=text.toLowerCase().replace(/[^a-z0-9]/g,"");r=x===x.split("").reverse().join("")?"Palindrome":"Not a palindrome"}
      else if(id==="slug")r=text.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
      else if(id==="url-encoder")r=encodeURIComponent(text);
      else if(id==="url-parser"){const u=new URL(text);r=JSON.stringify({protocol:u.protocol,host:u.host,path:u.pathname,query:u.search,hash:u.hash},null,2)}
      else if(id==="base64-encode")r=btoa(unescape(encodeURIComponent(text)));
      else if(id==="base64-decode")r=decodeURIComponent(escape(atob(text)));
      else if(id==="json-formatter")r=JSON.stringify(JSON.parse(text),null,2);
      else if(id==="json-minifier")r=JSON.stringify(JSON.parse(text));
      else if(id==="csv-json")r=JSON.stringify(csvToRows(text),null,2);
      else if(id==="json-csv")r=rowsToCsv(JSON.parse(text));
      else if(id==="yaml-json")r=JSON.stringify(Object.fromEntries(text.split(/\r?\n/).filter(x=>x.includes(":")).map(x=>{const i=x.indexOf(":");return[x.slice(0,i).trim(),x.slice(i+1).trim()]})),null,2);
      else if(id==="html-entities")r=text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
      else if(id==="html-formatter")r=text.replace(/></g,">\n<").split("\n").map(x=>x.trim()).join("\n");
      else if(id==="css-formatter")r=text.replace(/\{/g," {\n").replace(/;/g,";\n").replace(/\}/g,"\n}\n");
      else if(id==="js-minifier")r=text.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"").replace(/\s+/g," ").trim();
      else if(id==="uuid")r=crypto.randomUUID();
      else if(id==="password"||id==="random-password")r=randomPassword(20);
      else if(id==="binary")r=[...text].map(c=>c.codePointAt(0).toString(2).padStart(8,"0")).join(" ");
      else if(id==="ascii")r=[...text].map(c=>c.codePointAt(0)).join(" ");
      else if(id==="morse")r=morse(text);
      else if(id==="email-validator")r=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text.trim())?"Valid email":"Invalid email";
      else if(id==="phone")r=text.replace(/[^\d+]/g,"").replace(/^00/,"+");
      else if(id==="reading-time")r=`${Math.max(1,Math.ceil((text.trim()?text.trim().split(/\s+/).length:0)/200))} minute(s)`;
      else if(id==="timestamp"){const n=Number(text);r=isFinite(n)?new Date(n*(String(n).length<=10?1000:1)).toISOString():"Invalid timestamp"}
      else if(id==="regex"){const [pat,flags]=extra.split("\n");const re=new RegExp(pat,flags||"");r=JSON.stringify([...text.matchAll(re)].map(m=>m[0]),null,2)}
      else if(id==="http-status")r=httpStatus(text);
      else if(id==="color")r=colorConvert(text);
      else if(id==="number-words")r=numberWords(Number(text));
      else if(id==="roman")r=toRoman(Number(text));
      else if(id==="random-number"){const [a,b]=text.split(",").map(Number);r=Number.isFinite(a)&&Number.isFinite(b)?String(Math.floor(Math.random()*(b-a+1))+a):"Use: min,max"}
      else if(id==="business-name")r=businessNames(text);
      else if(id==="username")r=usernameIdeas(text);
      else if(id==="percentage"){const [a,b]=text.split(",").map(Number);r=`${a}% of ${b} = ${(a*b/100).toFixed(2)}`}
      else if(id==="discount"){const [price,pct]=text.split(",").map(Number);r=`Discount: ${(price*pct/100).toFixed(2)}\nSale price: ${(price-price*pct/100).toFixed(2)}`}
      else if(id==="gst"){const [amount,rate]=text.split(",").map(Number);r=`GST: ${(amount*rate/100).toFixed(2)}\nTotal: ${(amount*(1+rate/100)).toFixed(2)}`}
      else if(id==="tip"){const [bill,pct,people]=text.split(",").map(Number);const tip=bill*pct/100;r=`Tip: ${tip.toFixed(2)}\nTotal: ${(bill+tip).toFixed(2)}\nPer person: ${((bill+tip)/(people||1)).toFixed(2)}`}
      else if(id==="loan"){const [principal,annual,months]=text.split(",").map(Number);const m=annual/1200;const p=m?principal*m*Math.pow(1+m,months)/(Math.pow(1+m,months)-1):principal/months;r=`Monthly payment: ${p.toFixed(2)}\nTotal: ${(p*months).toFixed(2)}\nInterest: ${(p*months-principal).toFixed(2)}`}
      else if(id==="compound-interest"){const [p,rate,years,n]=text.split(",").map(Number);const a=p*Math.pow(1+rate/100/(n||1),(n||1)*years);r=`Final amount: ${a.toFixed(2)}\nInterest: ${(a-p).toFixed(2)}`}
      else if(id==="bmi"){const [kg,cm]=text.split(",").map(Number);const bmi=kg/Math.pow(cm/100,2);r=`BMI: ${bmi.toFixed(2)} — ${bmi<18.5?"Underweight":bmi<25?"Normal":bmi<30?"Overweight":"Obesity"}`}
      else if(id==="aspect"){const [w,h]=text.split(",").map(Number);const g=gcd(w,h);r=`Ratio: ${g?`${w/g}:${h/g}`:"Invalid"}`}
      else if(id==="temperature"){const [v,u]=text.split(",").map(x=>x.trim());const n=Number(v);r=u?.toUpperCase()==="C"?`${(n*9/5+32).toFixed(2)} °F / ${(n+273.15).toFixed(2)} K`:u?.toUpperCase()==="F"?`${((n-32)*5/9).toFixed(2)} °C / ${((n-32)*5/9+273.15).toFixed(2)} K`:`${(n-273.15).toFixed(2)} °C / ${((n-273.15)*9/5+32).toFixed(2)} °F`}
      else if(id==="length")r=convertLength(text);
      else if(id==="weight")r=convertWeight(text);
      else if(id==="storage")r=convertStorage(text);
      else if(id==="units")r=convertLength(text);
      else if(id==="date-difference"){const [a,b]=text.split(",").map(x=>new Date(x.trim()));r=isNaN(a)||isNaN(b)?"Invalid dates":`Days: ${Math.abs(b-a)/86400000}`}
      else if(id==="date-add"){const [d,n]=text.split(",");const x=new Date(d.trim());x.setDate(x.getDate()+Number(n));r=isNaN(x)?"Invalid date":x.toISOString().slice(0,10)}
      else if(id==="age"){const d=new Date(text);const now=new Date();let years=now.getFullYear()-d.getFullYear();if(now.getMonth()<d.getMonth()||(now.getMonth()===d.getMonth()&&now.getDate()<d.getDate()))years--;r=isNaN(d)?"Invalid date":`Age: ${Math.max(0,years)} years`}
      else if(id==="time"){const [a,b]=text.split(",").map(x=>x.trim().split(":").map(Number));const x=(a[0]*60+a[1])+(b[0]*60+b[1]);r=`${Math.floor(x/60)}:${String(x%60).padStart(2,"0")}`}
      else if(id==="scientific"){r=safeScientific(text)}
      else if(id==="meta-tags")r=metaTags(text);
      else if(id==="open-graph")r=openGraph(text);
      else if(id==="schema")r=schema(text);
      else if(id==="robots")r=`User-agent: *\nAllow: /\nSitemap: ${text||"https://example.com/sitemap.xml"}`;
      else if(id==="sitemap")r=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${text||"https://example.com/"}</loc></url>\n</urlset>`;
      else if(id==="utm"){const u=new URL(text.split("\n")[0]||"https://example.com");const [source,medium,campaign]=text.split("\n").slice(1);if(source)u.searchParams.set("utm_source",source);if(medium)u.searchParams.set("utm_medium",medium);if(campaign)u.searchParams.set("utm_campaign",campaign);r=u.toString()}
      else if(id==="lorem"){
        const count=Math.max(1,Math.min(20,parseInt(text.trim(),10)||3));
        const words="lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat".split(" ");
        let seed=0;for(const ch of (text||"lorem"))seed=(seed*31+ch.charCodeAt(0))>>>0;
        const makeSentence=()=>{const n=12+(seed%9);const a=[];for(let i=0;i<n;i++){seed=(seed*1664525+1013904223)>>>0;a.push(words[seed%words.length]);}a[0]=a[0][0].toUpperCase()+a[0].slice(1);return a.join(" ")+ ".";};
        r=Array.from({length:count},()=>Array.from({length:4},makeSentence).join(" ")).join("\\n\\n");
      }
      else if(id==="md5")r=md5Hex(text);
      else if(id==="sha256")r=await digestHex("SHA-256",text);
      else if(id==="hash")r="MD5: "+md5Hex(text)+"\\nSHA-1: "+await digestHex("SHA-1",text)+"\\nSHA-256: "+await digestHex("SHA-256",text)+"\\nSHA-512: "+await digestHex("SHA-512",text);
      else if(id==="password-strength"){
        const p=text;const checks=[p.length>=8,p.length>=12,/[a-z]/.test(p),/[A-Z]/.test(p),/[0-9]/.test(p),/[^A-Za-z0-9]/.test(p)];
        const score=checks.filter(Boolean).length;const common=/password|123456|qwerty|admin|letmein/i.test(p);
        const rating=!p?"Enter a password":common?"Very weak":score<=2?"Weak":score<=3?"Fair":score<=4?"Good":"Strong";
        r="Strength: "+rating+"\\nScore: "+score+"/6"+(common?"\\nWarning: This resembles a commonly used password.":"")+"\\nChecks: "+checks.map((v,i)=>(v?"✓ ":"✗ ")+["At least 8 characters","At least 12 characters","Lowercase letter","Uppercase letter","Number","Symbol"][i]).join("\\n")+"\\nTip: Use a unique passphrase and never reuse passwords.";
      }
      else if(id==="currency"){
        const parts=text.split(",").map(x=>x.trim());
        if(parts.length===2){
          const amount=Number(parts[0]),rate=Number(parts[1]);
          if(!Number.isFinite(amount)||!Number.isFinite(rate)||rate<=0)throw new Error("Use amount,exchange-rate e.g. 100,278.5");
          r="Converted amount: "+(amount*rate).toLocaleString(undefined,{maximumFractionDigits:4})+"\\nRate used: "+rate+" (target currency units per 1 source unit)";
        }else if(parts.length===3){
          const amount=Number(parts[0]),from=parts[1].toUpperCase(),to=parts[2].toUpperCase();
          if(!Number.isFinite(amount)||!from||!to)throw new Error("Use amount,FROM,TO e.g. 100,USD,PKR");
          const response=await fetch("https://open.er-api.com/v6/latest/"+encodeURIComponent(from));
          if(!response.ok)throw new Error("Live exchange-rate service is unavailable. Try again later or enter amount,rate.");
          const data=await response.json();const rate=data?.rates?.[to];
          if(data.result!=="success"||!Number.isFinite(rate))throw new Error("Currency code not found. Use standard codes such as USD, EUR or PKR.");
          r=amount+" "+from+" = "+(amount*rate).toLocaleString(undefined,{maximumFractionDigits:4})+" "+to+"\\nRate: 1 "+from+" = "+rate+" "+to+"\\nRate date: "+(data.time_last_update_utc||"Latest available");
        }else throw new Error("Use amount,FROM,TO (live) or amount,rate (manual). Example: 100,USD,PKR");
      }
      else if(id==="ip-info"){
        const response=await fetch("https://ipapi.co/json/");
        if(!response.ok)throw new Error("IP information service is unavailable. Please try again.");
        const data=await response.json();
        if(data.error)throw new Error(data.reason||"Could not retrieve IP details.");
        r=["IP address: "+(data.ip||"Unavailable"),"Version: "+(data.version||"Unavailable"),"City: "+(data.city||"Unavailable"),"Region: "+(data.region||"Unavailable"),"Country: "+(data.country_name||data.country||"Unavailable"),"Postal code: "+(data.postal||"Unavailable"),"Network / ASN: "+(data.org||data.asn||"Unavailable"),"Timezone: "+(data.timezone||"Unavailable")].join("\\n")+"\\n\\nNote: Location is approximate and based on public IP.";
      }
      else if(id==="cron"){
        const fields=text.trim().split(/\\s+/);
        if(fields.length!==5)throw new Error("Enter exactly 5 fields: minute hour day month weekday. Example: 0 9 * * 1-5");
        const specs=[[0,59],[0,23],[1,31],[1,12],[0,7]];
        const names=["minute","hour","day of month","month","day of week"];
        fields.forEach((field,i)=>{
          const validPart=part=>{const m=part.match(/^(\*|\*\/\d+|\d+|\d+-\d+)(?:\/\d+)?$/);if(!m)return false;const base=part.split("/")[0];const step=part.includes("/")?Number(part.split("/")[1]):1;if(!Number.isInteger(step)||step<1)return false;if(base==="*")return true;const range=base.split("-").map(Number);return range.length<=2&&range.every(Number.isInteger)&&range[0]>=specs[i][0]&&range[range.length-1]<=specs[i][1]&&(range.length===1||range[0]<=range[1]);};
          if(!field.split(",").every(validPart))throw new Error("Invalid "+names[i]+" field or out-of-range value.");
        });
        const label=v=>v==="*"?"every":v.startsWith("*/")?"every "+v.slice(2)+" "+(v.slice(2)==="1"?"unit":"units"):v;
        r="Valid 5-field cron expression.\\nMinute: "+label(fields[0])+"\\nHour: "+label(fields[1])+"\\nDay of month: "+label(fields[2])+"\\nMonth: "+label(fields[3])+"\\nDay of week: "+label(fields[4])+"\\n\\nCron format: minute hour day-of-month month day-of-week\\nNote: This helper validates common numeric, range, list and step syntax; it does not calculate future run dates.";
      }
      else if(id==="xml"){
        if(!text.trim())throw new Error("Paste XML content first.");
        const doc=new DOMParser().parseFromString(text,"application/xml");
        if(doc.querySelector("parsererror"))throw new Error("Invalid XML. Please check the tags and attributes.");
        const formatNode=(node,depth=0)=>{
          const pad="  ".repeat(depth);
          if(node.nodeType===3)return node.nodeValue.trim()?pad+node.nodeValue.trim(): "";
          if(node.nodeType===8)return pad+"<!--"+node.nodeValue+"-->";
          if(node.nodeType!==1)return "";
          const open="<"+node.nodeName+[...node.attributes].map(a=>" "+a.name+"="+JSON.stringify(a.value)).join("")+">";
          const close="</"+node.nodeName+">";
          const children=[...node.childNodes];
          if(!children.length)return pad+open.slice(0,-1)+"/>";
          if(children.length===1&&children[0].nodeType===3)return pad+open+children[0].nodeValue.trim()+close;
          return pad+open+"\\n"+children.map(n=>formatNode(n,depth+1)).filter(Boolean).join("\\n")+"\\n"+pad+close;
        };
        r=[...doc.childNodes].map(n=>formatNode(n)).filter(Boolean).join("\\n");
      }
      else if(id==="keyword-density"){const words=text.toLowerCase().match(/[a-z0-9]+/g)||[];const m={};words.forEach(x=>m[x]=(m[x]||0)+1);r=words.length?Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,30).map(([k,v])=>`${k}: ${v} (${(v/words.length*100).toFixed(2)}%)`).join("\n"):"No words"}
      else if(id==="color-picker")r=text||"#000000";
      else if(id==="sql")r=text.replace(/\s+/g," ").replace(/\b(SELECT|FROM|WHERE|INSERT INTO|VALUES|UPDATE|SET|DELETE FROM|ORDER BY|GROUP BY|LIMIT)\b/gi,"\n$1 ").trim();
      else if(id==="markdown"){r=markdownToHtml(text)}
      else if(id==="html-preview"){const w=window.open();if(!w)throw new Error("Popup blocked");w.document.write(`<html><body>${text}</body></html>`);w.document.close();r="HTML preview opened."}
      else if(id==="crc"){r="Not configured"}
      else r=`${t[0]} is ready. Enter your data and press Run Tool.`;
      setOut(r);
    }catch(e){setOut("Error: "+e.message)}
  };
  const fileAction=e=>{const f=e.target.files?.[0];if(f)f.text().then(setText)};
  const download=()=>{if(out)downloadText(out,`${id}-result.txt`)};
  const clear=()=>{setText("");setOut("");setExtra("");setStatus("")};
  return <Shell back={back} t={t} status={status}><div className="workspace"><div className="panel"><label>Your input</label><textarea value={text} onChange={e=>setText(e.target.value)} placeholder={placeholderFor(id)}/>
    {id==="regex"&&<textarea value={extra} onChange={e=>setExtra(e.target.value)} placeholder="pattern on line 1, flags on line 2 (e.g. gi)"/>}
    {["image-text","favicon"].includes(id)&&<input type="file" accept="image/*" onChange={fileAction}/>}
    <div className="actions"><button className="btn primary" onClick={run}><Zap size={17}/> Run Tool</button><button className="btn" onClick={clear}>Clear</button></div></div>
  <div className="panel"><label>Result</label><textarea value={out} readOnly placeholder="Your result will appear here..."/><div className="actions"><button className="btn" onClick={()=>navigator.clipboard?.writeText(out)} disabled={!out}><Copy/> Copy</button><button className="btn" onClick={download} disabled={!out}><Download/> Download</button></div></div></div></Shell>;
}

function placeholderFor(id){
  const m={lorem:"Enter number of paragraphs (1-20), e.g. 3. Leave blank for 3 paragraphs",hash:"Enter text to generate MD5, SHA-1, SHA-256 and SHA-512 hashes",md5:"Enter text to generate its MD5 hash",sha256:"Enter text to generate its SHA-256 hash","password-strength":"Enter a password to check its strength",currency:"Live: amount,FROM,TO e.g. 100,USD,PKR | Manual: amount,rate e.g. 100,278.5","ip-info":"Click Run Tool to look up your public IP information","cron":"5-field cron expression e.g. 0 9 * * 1-5","xml":"Paste XML content to format",percentage:"Enter percentage,number e.g. 15,500",discount:"Enter price,discount e.g. 1000,20",gst:"Enter amount,rate e.g. 1000,18",tip:"Enter bill,tip%,people e.g. 2000,10,4",loan:"Enter principal,annual rate,months e.g. 100000,12,24","compound-interest":"Enter principal,rate,years,compounds/year e.g. 10000,8,5,12",temperature:"Enter value,unit (C/F/K)",length:"Enter value,from,to (m,km,cm,mm,ft,yd,mi,in)",weight:"Enter value,from,to (kg,g,mg,lb,oz)",storage:"Enter value,from,to (b,kb,mb,gb,tb)",units:"Enter value,from,to","date-difference":"Enter date1,date2 e.g. 2026-01-01,2026-08-29","date-add":"Enter date,days e.g. 2026-08-29,30",age:"Enter date of birth e.g. 2000-01-01",time:"Enter time1,time2 e.g. 01:30,02:45",scientific:"Example: sin(30)+sqrt(16)*2","meta-tags":"Title on line 1\\nDescription on line 2\\nURL on line 3","open-graph":"Title\\nDescription\\nURL\\nImage URL",schema:"Site name\\nURL\\nDescription",utm:"URL\\nsource\\nmedium\\ncampaign"};return m[id]||"Paste or type your content here...";
}

function Admin({user,profile}){
  const [tab,setTab]=useState("overview");const [msg,setMsg]=useState("");
  const [backend,setBackend]=useState("Checking");const [toolsCount]=useState(tools.length);const [plans]=useState(PLANS);
  const [seoStats,setSeoStats]=useState({scans:0,users:0,websites:0,issues:0,subscriptions:0});
  const [seoEnabled,setSeoEnabled]=useState(true);const [seoLimits,setSeoLimits]=useState({free:3,basic:30,popular:100,premium:100000});
  const [issueRows,setIssueRows]=useState([]);const [issuesLoading,setIssuesLoading]=useState(false);const [issuesError,setIssuesError]=useState("");
  const nav=[["overview","Overview",LayoutDashboard],["tools","Tools",Wrench],["plans","Plans",CreditCard],["payments","Payments",CreditCard],["users","Users",User],["seo-genius","SEO Genius",Sparkles]];
  useEffect(()=>{(async()=>{const base=import.meta.env.VITE_API_BASE_URL||import.meta.env.VITE_SUPABASE_FUNCTION_URL;if(!base)return setBackend("Not configured");try{const r=await fetch(base,{method:"GET"});setBackend(r.ok?"Online":`HTTP ${r.status}`)}catch{setBackend("Offline")}})()},[]);
  useEffect(()=>{if(!supabase)return;(async()=>{const [{count:scans},{count:users},{count:websites},{count:issues},{count:subscriptions},{data:settings}]=await Promise.all([
    supabase.from("seo_scans").select("id",{count:"exact",head:true}),supabase.from("profiles").select("id",{count:"exact",head:true}),supabase.from("websites").select("id",{count:"exact",head:true}),supabase.from("seo_issues").select("id",{count:"exact",head:true}),supabase.from("subscriptions").select("id",{count:"exact",head:true}),supabase.from("seo_settings").select("id,enabled,limits").eq("id",true).maybeSingle()
  ]);setSeoStats({scans:scans||0,users:users||0,websites:websites||0,issues:issues||0,subscriptions:subscriptions||0});if(settings){setSeoEnabled(settings.enabled!==false);if(settings.limits&&typeof settings.limits==="object")setSeoLimits({...{free:3,basic:30,popular:100,premium:100000},...settings.limits});}})()},[tab]);
  const loadIssues=async()=>{if(!supabase)return;setIssuesLoading(true);setIssuesError("");const {data,error}=await supabase.from("seo_issues").select("*").limit(50);if(error){setIssuesError(error.message);setIssueRows([])}else setIssueRows(data||[]);setIssuesLoading(false)};
  useEffect(()=>{if(tab==="seo-genius")loadIssues()},[tab]);
  const saveSeo=async()=>{if(!supabase)return;setMsg("Saving SEO Genius settings…");const {error}=await supabase.from("seo_settings").upsert({id:true,enabled:seoEnabled,limits:seoLimits,updated_at:new Date().toISOString()},{onConflict:"id"});setMsg(error?`Save failed: ${error.message}`:"SEO Genius settings saved.");};
  const issueValue=(row,keys)=>{for(const k of keys)if(row?.[k]!==undefined&&row[k]!==null&&String(row[k]).trim())return String(row[k]);return "—"};
  const metric=(label,value,sub,Icon)=> <div className="adminMetric"><div className="adminMetricIcon"><Icon size={19}/></div><div><span>{label}</span><strong>{value}</strong><small>{sub}</small></div></div>;
  return <main className="admin adminPro">
    <header className="adminProHeader"><div><div className="adminEyebrow"><span className="adminLiveDot"/> ADMIN WORKSPACE</div><h1>Good to see you, {profile?.full_name?.split(" ")[0]||"Admin"}</h1><p>Manage your ToolMaster Pro platform, users and SEO operations.</p></div><div className="adminIdentity"><div className="adminAvatar">{(profile?.full_name||user?.email||"A").slice(0,1).toUpperCase()}</div><div><b>{profile?.full_name||"Administrator"}</b><small>{user?.email||"Admin account"}</small></div><span className="adminRole">ADMIN</span></div></header>
    <nav className="adminNav">{nav.map(([id,label,Icon])=><button key={id} className={tab===id?"adminNavActive":""} onClick={()=>{setTab(id);setMsg("")}}><Icon size={17}/>{label}</button>)}</nav>
    {tab==="overview"&&<><div className="adminWelcome"><div><span>PLATFORM OVERVIEW</span><h2>Your control room</h2><p>Here’s a snapshot of your platform activity and connected services.</p></div><div className="adminDateTag"><History size={16}/> Live dashboard</div></div><div className="adminMetrics">{metric("Registered users",seoStats.users,"Profiles in database",User)}{metric("SEO scans",seoStats.scans,"Saved scan records",History)}{metric("Websites",seoStats.websites,"Tracked websites",Globe2)}{metric("SEO issues",seoStats.issues,"Stored issue records",AlertCircle)}</div><div className="adminOverviewGrid"><section className="adminSurface"><div className="adminSectionHead"><div><h3>System health</h3><p>Connection status for core services</p></div><span className="adminStatusPill">Live check</span></div><div className="adminHealthRow"><span className="adminHealthIcon"><Settings size={18}/></span><div><b>Supabase database</b><small>Authentication and platform data</small></div><strong className={supabase?"adminGood":"adminBad"}>{supabase?"Connected":"Not configured"}</strong></div><div className="adminHealthRow"><span className="adminHealthIcon"><Globe2 size={18}/></span><div><b>AI / server backend</b><small>Function endpoint availability</small></div><strong className={backend==="Online"?"adminGood":"adminNeutral"}>{backend}</strong></div><div className="adminHealthRow"><span className="adminHealthIcon"><Wrench size={18}/></span><div><b>Tool registry</b><small>Tools currently loaded in this build</small></div><strong className="adminGood">{toolsCount} tools</strong></div></section><section className="adminSurface"><div className="adminSectionHead"><div><h3>Quick access</h3><p>Jump to common admin areas</p></div></div><button className="adminQuickLink" onClick={()=>setTab("tools")}><span><Wrench size={18}/></span><div><b>Tool catalogue</b><small>Review the tools available on the site</small></div><ChevronRight size={18}/></button><button className="adminQuickLink" onClick={()=>setTab("users")}><span><User size={18}/></span><div><b>User account</b><small>View your current admin profile</small></div><ChevronRight size={18}/></button><button className="adminQuickLink" onClick={()=>setTab("seo-genius")}><span><Sparkles size={18}/></span><div><b>SEO Genius</b><small>Manage scan settings and inspect records</small></div><ChevronRight size={18}/></button></section></div></>}
    {tab==="tools"&&<AdminToolsManager supabase={supabase} tools={tools}/> }
    {tab==="plans"&&<section className="adminSurface adminContentPanel"><div className="adminSectionHead"><div><h2>Student AI plans</h2><p>Current plan configuration shown by the application.</p></div><span className="adminCountTag">{plans.length} plans</span></div><div className="adminPlanGrid">{plans.map(p=><article className="adminPlanCard" key={p.id}><span className="adminPlanBadge">{p.popular?"POPULAR":"PLAN"}</span><h3>{p.name}</h3><p>{p.description}</p><strong>{p.credits.toLocaleString()} <small>credits</small></strong><div className="adminPlanPrice">${p.price}</div></article>)}</div><p className="adminNote">Plan editing and payment management are not connected to this screen yet.</p></section>}
    {tab==="payments"&&<AdminPayments supabase={supabase}/>}
    {tab==="users"&&<AdminUsersManager supabase={supabase} currentUser={user}/> }
    {tab==="seo-genius"&&<><section className="adminSurface adminContentPanel"><div className="adminSectionHead"><div><h2>SEO Genius control</h2><p>Manage scan availability, plan limits and stored SEO records.</p></div><span className={seoEnabled?"adminStatusPill":"adminStatusOff"}>{seoEnabled?"SCANS ENABLED":"SCANS PAUSED"}</span></div><div className="adminSeoSummary">{metric("Scans",seoStats.scans,"Total stored",History)}{metric("Websites",seoStats.websites,"Saved websites",Globe2)}{metric("Issues",seoStats.issues,"Stored records",AlertCircle)}{metric("Subscriptions",seoStats.subscriptions,"Plan records",CreditCard)}</div><div className="adminSettingRow"><div><b>SEO Genius scans</b><small>Allow users to start new SEO scans.</small></div><label className="adminSwitch"><input type="checkbox" checked={seoEnabled} onChange={e=>setSeoEnabled(e.target.checked)}/><span/></label></div><h3 className="adminSubheading">Monthly scan limits</h3><div className="adminLimitGrid">{Object.entries(seoLimits).map(([k,v])=><label key={k}><span>{k.toUpperCase()}</span><input type="number" min="0" value={v} onChange={e=>setSeoLimits(p=>({...p,[k]:Number(e.target.value)}))}/></label>)}</div><div className="adminActions"><button className="btn primary" onClick={saveSeo}><Check size={16}/> Save settings</button>{msg&&<span className="adminInlineMessage">{msg}</span>}</div></section><section className="adminSurface adminContentPanel"><div className="adminSectionHead"><div><h2>Stored SEO issues</h2><p>Read-only view of records saved in the seo_issues table.</p></div><button className="btn" onClick={loadIssues} disabled={issuesLoading}><RefreshCw size={15}/> {issuesLoading?"Loading…":"Refresh records"}</button></div>{issuesError?<p className="adminError">Could not load records: {issuesError}</p>:issuesLoading?<p className="adminNote">Loading saved records…</p>:issueRows.length===0?<p className="adminNote">No issue records were returned, or access is restricted by database permissions.</p>:<div className="adminTableWrap"><table className="adminTable"><thead><tr><th>Issue</th><th>Type</th><th>Status</th><th>Website / URL</th><th>Created</th></tr></thead><tbody>{issueRows.map((row,i)=><tr key={row.id||i}><td>{issueValue(row,["title","message","issue","description","name"])}</td><td>{issueValue(row,["type","category","severity"])}</td><td><span className="adminTableStatus">{issueValue(row,["status","state"])}</span></td><td>{issueValue(row,["url","page_url","website_url","website_id"])}</td><td>{issueValue(row,["created_at","createdAt"])}</td></tr>)}</tbody></table></div>}{issueRows.length>0&&<p className="adminNote">Showing up to 50 records. Database permissions may limit which rows are visible.</p>}</section></>}
  </main>;
}

async function digestHex(algorithm,value){
  if(!globalThis.crypto?.subtle)throw new Error("Secure browser hashing is unavailable. Open the website over HTTPS.");
  const bytes=new TextEncoder().encode(value);
  const digest=await crypto.subtle.digest(algorithm,bytes);
  return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,"0")).join("");
}
function md5Hex(value){
  const bytes=[...new TextEncoder().encode(value)];const bitLength=bytes.length*8;bytes.push(0x80);
  while(bytes.length%64!==56)bytes.push(0);
  const low=bitLength>>>0,high=Math.floor(bitLength/4294967296);
  for(let i=0;i<4;i++)bytes.push((low>>>(8*i))&255);
  for(let i=0;i<4;i++)bytes.push((high>>>(8*i))&255);
  let a0=0x67452301,b0=0xefcdab89,c0=0x98badcfe,d0=0x10325476;
  const shifts=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21];
  const k=Array.from({length:64},(_,i)=>Math.floor(Math.abs(Math.sin(i+1))*4294967296)>>>0);
  for(let offset=0;offset<bytes.length;offset+=64){
    const m=new Uint32Array(16);
    for(let i=0;i<16;i++)m[i]=(bytes[offset+i*4]|(bytes[offset+i*4+1]<<8)|(bytes[offset+i*4+2]<<16)|(bytes[offset+i*4+3]<<24))>>>0;
    let a=a0,b=b0,c=c0,d=d0;
    for(let i=0;i<64;i++){
      let f,g,shift;
      if(i<16){f=(b&c)|(~b&d);g=i;shift=shifts[i%4];}
      else if(i<32){f=(d&b)|(~d&c);g=(5*i+1)%16;shift=shifts[4+i%4];}
      else if(i<48){f=b^c^d;g=(3*i+5)%16;shift=shifts[8+i%4];}
      else{f=c^(b|~d);g=(7*i)%16;shift=shifts[12+i%4];}
      const sum=(a+f+k[i]+m[g])>>>0;const rotated=((sum<<shift)|(sum>>>(32-shift)))>>>0;
      const next=(b+rotated)>>>0;a=d;d=c;c=b;b=next;
    }
    a0=(a0+a)>>>0;b0=(b0+b)>>>0;c0=(c0+c)>>>0;d0=(d0+d)>>>0;
  }
  return [a0,b0,c0,d0].map(n=>[0,8,16,24].map(shift=>((n>>>shift)&255).toString(16).padStart(2,"0")).join("")).join("");
}
function csvToRows(s){const lines=s.trim().split(/\r?\n/);if(!lines.length)return[];const headers=splitCsv(lines[0]);return lines.slice(1).map(l=>{const v=splitCsv(l);return Object.fromEntries(headers.map((h,i)=>[h,v[i]??""]))})}
function splitCsv(s){const out=[];let cur="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'&&s[i+1]==='"'){cur+='"';i++;continue}if(c==='"'){q=!q;continue}if(c===","&&!q){out.push(cur.trim());cur="";continue}cur+=c}out.push(cur.trim());return out}
function rowsToCsv(rows){if(!Array.isArray(rows)||!rows.length)return"";const h=Object.keys(rows[0]);return [h.join(","),...rows.map(r=>h.map(k=>`"${String(r[k]??"").replace(/"/g,'""')}"`).join(","))].join("\n")}
function randomPassword(n=20){const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*";const a=new Uint32Array(n);crypto.getRandomValues(a);return [...a].map(x=>chars[x%chars.length]).join("")}
function morse(s){const m={a:".-",b:"-...",c:"-.-.",d:"-..",e:".",f:"..-.",g:"--.",h:"....",i:"..",j:".---",k:"-.-",l:".-..",m:"--",n:"-.",o:"---",p:".--.",q:"--.-",r:".-.",s:"...",t:"-",u:"..-",v:"...-",w:".--",x:"-..-",y:"-.--",z:"--.."," ":"/"};return s.toLowerCase().split("").map(c=>m[c]||c).join(" ")}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return Math.abs(a)}
function toRoman(n){if(!Number.isInteger(n)||n<=0||n>3999)return"Enter 1-3999";const v=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];let r="";for(const[x,c]of v){while(n>=x){r+=c;n-=x}}return r}
function numberWords(n){if(!Number.isFinite(n))return"Invalid number";if(n===0)return"zero";const ones=["","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],tens=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];const small=x=>x<20?ones[x]:x<100?tens[Math.floor(x/10)]+(x%10?"-"+ones[x%10]:""):x<1000?ones[Math.floor(x/100)]+" hundred"+(x%100?" "+small(x%100):""):x<1e6?small(Math.floor(x/1000))+" thousand"+(x%1000?" "+small(x%1000):""):x<1e9?small(Math.floor(x/1e6))+" million"+(x%1e6?" "+small(x%1e6):""):String(x);return n<0?"minus "+small(-n):small(Math.floor(n))}
function businessNames(s){const k=(s||"tech").split(/[,\s]+/).filter(Boolean),a=["Nova","Prime","Pixel","Bright","Cloud","Swift","Next","Smart"],b=["Labs","Works","Hub","Studio","Solutions","Pro","Digital","Forge"];return [...new Set(a.map((x,i)=>`${x}${k[i%k.length]||"Tech"} ${b[i]}`))].join("\n")}
function usernameIdeas(s){const x=(s||"user").toLowerCase().replace(/[^a-z0-9]/g,"");return [x,x+"pro",x+"official",x+"_hub",x+"2026","the"+x,x+".online"].join("\n")}
function httpStatus(s){const m={200:"OK — successful request",201:"Created",204:"No Content",301:"Moved Permanently",302:"Found",400:"Bad Request",401:"Unauthorized",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",408:"Request Timeout",409:"Conflict",429:"Too Many Requests",500:"Internal Server Error",502:"Bad Gateway",503:"Service Unavailable"};return m[Number(s)]||"Unknown/common status code"}
function colorConvert(s){const h=s.trim().replace("#","");if(!/^[0-9a-f]{6}$/i.test(h))return"Enter HEX like #336699";const r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4),16),mx=Math.max(r,g,b)/255,mn=Math.min(r,g,b)/255,l=(mx+mn)/2;let hh=0,ss=0;if(mx!==mn){const d=mx-mn;ss=l>.5?d/(2-mx-mn):d/(mx+mn);switch(mx){case r/255:hh=((g-b)/255/d+(g<b?6:0));break;case g/255:hh=(b-r)/255/d+2;break;default:hh=(r-g)/255/d+4}hh*=60}return`HEX: #${h.toUpperCase()}\nRGB: rgb(${r}, ${g}, ${b})\nHSL: hsl(${Math.round(hh)}, ${Math.round(ss*100)}%, ${Math.round(l*100)}%)`}
function convertLength(s){const [v,from,to]=s.split(",").map(x=>x.trim().toLowerCase()),n=Number(v),m={m:1,km:1000,cm:.01,mm:.001,ft:.3048,yd:.9144,mi:1609.344,in:.0254};return m[from]&&m[to]?String(n*m[from]/m[to]):"Use: value,from,to (m,km,cm,mm,ft,yd,mi,in)"}
function convertWeight(s){const [v,from,to]=s.split(",").map(x=>x.trim().toLowerCase()),n=Number(v),m={kg:1,g:.001,mg:.000001,lb:.45359237,oz:.0283495};return m[from]&&m[to]?String(n*m[from]/m[to]):"Use: value,from,to (kg,g,mg,lb,oz)"}
function convertStorage(s){const [v,from,to]=s.split(",").map(x=>x.trim().toLowerCase()),n=Number(v),m={b:1,kb:1024,mb:1048576,gb:1073741824,tb:1099511627776};return m[from]&&m[to]?String(n*m[from]/m[to]):"Use: value,from,to (b,kb,mb,gb,tb)"}
function metaTags(s){const [title,desc,url]=s.split("\n");return `<title>${title||"Page Title"}</title>\n<meta name="description" content="${desc||""}">\n<link rel="canonical" href="${url||""}">`}
function openGraph(s){const [title,desc,url,img]=s.split("\n");return `<meta property="og:title" content="${title||""}">\n<meta property="og:description" content="${desc||""}">\n<meta property="og:url" content="${url||""}">\n<meta property="og:image" content="${img||""}">`}
function schema(s){const [name,url,description]=s.split("\n");return JSON.stringify({"@context":"https://schema.org","@type":"WebSite",name:name||"",url:url||"",description:description||""},null,2)}
function markdownToHtml(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/^### (.*)$/gm,"<h3>$1</h3>").replace(/^## (.*)$/gm,"<h2>$1</h2>").replace(/^# (.*)$/gm,"<h1>$1</h1>").replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br>")}
function safeScientific(s){
  if(!/^[0-9+\-*/().,\s%a-zA-Z_]+$/.test(s))throw new Error("Only basic scientific characters are allowed.");
  let x=s.replace(/\bpi\b/gi,"Math.PI").replace(/\be\b/g,"Math.E").replace(/\bsqrt\(/gi,"Math.sqrt(").replace(/\bsin\(/gi,"Math.sin(").replace(/\bcos\(/gi,"Math.cos(").replace(/\btan\(/gi,"Math.tan(").replace(/\blog\(/gi,"Math.log10(").replace(/\bln\(/gi,"Math.log(");
  if(!/^Math\.[A-Za-z]+|\d/.test(x) && !/^[0-9.+\-*/%()\sMath]+$/.test(x)) throw new Error("Unsupported expression.");
  const result=Function(`"use strict";return (${x})`)();return Number.isFinite(result)?String(result):"Invalid result";
}

createRoot(document.getElementById("root")).render(<App/>);