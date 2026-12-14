/* ToolMaster Pro FINAL ALL-TOOLS BUILD */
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
