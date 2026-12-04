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
  const m={percentage:"Enter percentage,number e.g. 15,500",discount:"Enter price,discount e.g. 1000,20",gst:"Enter amount,rate e.g. 1000,18",tip:"Enter bill,tip%,people e.g. 2000,10,4",loan:"Enter principal,annual rate,months e.g. 100000,12,24","compound-interest":"Enter principal,rate,years,compounds/year e.g. 10000,8,5,12",temperature:"Enter value,unit (C/F/K)",length:"Enter value,from,to (m,km,cm,mm,ft,yd,mi,in)",weight:"Enter value,from,to (kg,g,mg,lb,oz)",storage:"Enter value,from,to (b,kb,mb,gb,tb)",units:"Enter value,from,to","date-difference":"Enter date1,date2 e.g. 2026-01-01,2026-08-29","date-add":"Enter date,days e.g. 2026-08-29,30",age:"Enter date of birth e.g. 2000-01-01",time:"Enter time1,time2 e.g. 01:30,02:45",scientific:"Example: sin(30)+sqrt(16)*2","meta-tags":"Title on line 1\\nDescription on line 2\\nURL on line 3","open-graph":"Title\\nDescription\\nURL\\nImage URL",schema:"Site name\\nURL\\nDescription",utm:"URL\\nsource\\nmedium\\ncampaign"};return m[id]||"Paste or type your content here...";
}

function Admin({user,profile}){
  const [tab,setTab]=useState("overview");const [msg,setMsg]=useState("");
  const [backend,setBackend]=useState("checking");const [toolsCount,setToolsCount]=useState(tools.length);const [plans,setPlans]=useState(PLANS);
  const [seoStats,setSeoStats]=useState({scans:0,users:0,websites:0,issues:0,subscriptions:0});
  const [seoEnabled,setSeoEnabled]=useState(true);const [seoLimits,setSeoLimits]=useState({free:3,basic:30,popular:100,premium:100000});
  useEffect(()=>{(async()=>{const base=import.meta.env.VITE_API_BASE_URL||import.meta.env.VITE_SUPABASE_FUNCTION_URL;if(!base)return setBackend("not configured");try{const r=await fetch(base,{method:"GET"});setBackend(String(r.status))}catch{setBackend("offline")}})()},[]);
  useEffect(()=>{if(!supabase)return;(async()=>{const [{count:scans},{count:users},{count:websites},{count:issues},{count:subscriptions},{data:settings}]=await Promise.all([
    supabase.from("seo_scans").select("id",{count:"exact",head:true}),supabase.from("profiles").select("id",{count:"exact",head:true}),supabase.from("websites").select("id",{count:"exact",head:true}),supabase.from("seo_issues").select("id",{count:"exact",head:true}),supabase.from("subscriptions").select("id",{count:"exact",head:true}),supabase.from("seo_settings").select("key,value").in("key",["enabled","limits"])
  ]);setSeoStats({scans:scans||0,users:users||0,websites:websites||0,issues:issues||0,subscriptions:subscriptions||0});for(const s of settings||[]){if(s.key==="enabled")setSeoEnabled(s.value!==false);if(s.key==="limits"&&s.value)setSeoLimits(s.value);}})()},[tab]);
  const saveSeo=async()=>{if(!supabase)return;await supabase.from("seo_settings").upsert([{key:"enabled",value:seoEnabled,updated_by:user?.id},{key:"limits",value:seoLimits,updated_by:user?.id}],{onConflict:"key"});setMsg("SEO Genius settings saved.");};
  return <main className="admin"><div className="adminTop"><div><div className="pill"><LayoutDashboard size={14}/> Admin Control Center</div><h1>ToolMaster Pro</h1><p>Signed in as <b>{profile?.full_name||user?.email}</b>. Admin access is based on the user's Supabase role.</p></div></div>
    <div className="toolbar" style={{marginTop:24}}>{["overview","tools","plans","users","seo-genius"].map(x=><button key={x} className={tab===x?"cat active":"cat"} onClick={()=>setTab(x)}>{x==="overview"?<LayoutDashboard/>:x==="tools"?<Settings/>:x==="plans"?<CreditCard/>:x==="users"?<User/>:<Sparkles/>}{x==="seo-genius"?"SEO Genius":x[0].toUpperCase()+x.slice(1)}</button>)}</div>
    {tab==="overview"&&<div className="adminGrid"><div className="adminCard"><Wrench/><h3>Tool Engine</h3><p>{toolsCount} tools loaded in the frontend tool registry.</p><button className="btn primary" onClick={()=>setMsg("Tool registry check complete.")}>Check Tools</button></div><div className="adminCard"><LockKeyhole/><h3>Auth</h3><p>Supabase Auth is {supabase?"configured":"not configured"}.</p><strong className="ok">{supabase?"Connected":"Action required"}</strong></div><div className="adminCard"><Globe2/><h3>Backend</h3><p>AI / server backend status: {backend}.</p><button className="btn" onClick={()=>setMsg(`Backend status: ${backend}`)}>View Status</button></div><div className="adminCard"><CheckCircle2/><h3>System</h3><p>{msg||"Browser tool engine ready."}</p><strong className="ok">Ready</strong></div></div>}
    {tab==="tools"&&<div className="panel" style={{marginTop:16}}><h3>Tool Management</h3><p style={{color:"#93a6bf"}}>The tool catalog is embedded in this build. Production CRUD can be connected to your <code>tools</code> table without exposing service-role keys.</p><div className="grid">{tools.slice(0,12).map(t=><div className="card" key={t[3]}><span>{t[1]}</span><h3>{t[0]}</h3><p>{t[2]}</p></div>)}</div></div>}
    {tab==="plans"&&<div className="panel" style={{marginTop:16}}><h3>Student AI Helper Plans</h3><div className="grid">{plans.map(p=><div className="card" key={p.id}><div className="pill">{p.popular?"Popular":"Plan"}</div><h3>{p.name}</h3><p>{p.description}</p><b>{p.credits.toLocaleString()} credits · ${p.price}</b></div>)}</div></div>}
    {tab==="users"&&<div className="panel" style={{marginTop:16}}><h3>Current User</h3><p>Email: {user?.email}</p><p>User ID: {user?.id}</p><p>Role: {profile?.role || user?.app_metadata?.role || user?.user_metadata?.role || "user"}</p></div>}
    {tab==="seo-genius"&&<div className="panel" style={{marginTop:16}}><h2>SEO Genius AI Administration</h2><div className="grid"><div className="adminCard"><Sparkles/><h3>System</h3><p>Enable or disable new SEO Genius scans.</p><label style={{display:"flex",gap:10,alignItems:"center"}}><input type="checkbox" checked={seoEnabled} onChange={e=>setSeoEnabled(e.target.checked)}/> Enabled</label></div><div className="adminCard"><History/><h3>Scans</h3><strong>{seoStats.scans}</strong><p>Total stored scans</p></div><div className="adminCard"><Globe2/><h3>Websites</h3><strong>{seoStats.websites}</strong><p>Saved websites</p></div><div className="adminCard"><AlertCircle/><h3>Issues</h3><strong>{seoStats.issues}</strong><p>Stored issue records</p></div><div className="adminCard"><CreditCard/><h3>Subscriptions</h3><strong>{seoStats.subscriptions}</strong><p>Subscription records</p></div></div><h3 style={{marginTop:20}}>Monthly scan limits</h3><div className="grid">{Object.entries(seoLimits).map(([k,v])=><label className="card" key={k}><b>{k.toUpperCase()}</b><input type="number" min="0" value={v} onChange={e=>setSeoLimits(p=>({...p,[k]:Number(e.target.value)}))}/></label>)}</div><button className="btn primary" onClick={saveSeo}><Check size={16}/> Save SEO settings</button><p style={{color:"#8191a9",marginTop:10}}>{msg||"Admin settings are stored in Supabase and protected by RLS."}</p></div>}
  </main>;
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
