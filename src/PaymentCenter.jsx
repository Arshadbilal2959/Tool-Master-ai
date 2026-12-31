import React,{useEffect,useState} from "react";
import {CheckCircle2,Clock,Upload,RefreshCw,Save,Check,X,ExternalLink,AlertCircle} from "lucide-react";

const money=n=>"$"+Number(n||0).toFixed(2);
const field={width:"100%",padding:"10px 12px",border:"1px solid #d8dee8",borderRadius:9,marginTop:5};

export function PaymentCheckout({supabase,user,productKey,plan,onClose}){
 const [bank,setBank]=useState(null),[country,setCountry]=useState("Pakistan"),[payer,setPayer]=useState(""),[reference,setReference]=useState(""),[note,setNote]=useState(""),[file,setFile]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(""),[done,setDone]=useState(false);
 useEffect(()=>{let live=true;(async()=>{const {data,error}=await supabase.from("payment_bank_settings").select("bank_name,account_title,account_number,iban,swift_bic,raast_id,instructions,is_active").eq("id",true).maybeSingle();if(live){if(error)setError("Bank details could not be loaded: "+error.message);else setBank(data);}})();return()=>{live=false}},[supabase]);
 const submit=async e=>{
  e.preventDefault();setError("");
  if(!file){setError("Please upload your bank transfer receipt.");return;}
  if(file.size>10*1024*1024){setError("Receipt must be 10 MB or smaller.");return;}
  if(!["image/jpeg","image/png","image/webp","application/pdf"].includes(file.type)){setError("Upload JPG, PNG, WebP or PDF only.");return;}
  setBusy(true);
  try{
   const ext=(file.name.split(".").pop()||"file").toLowerCase().replace(/[^a-z0-9]/g,"");
   const path=user.id+"/"+crypto.randomUUID()+"."+ext;
   const upload=await supabase.storage.from("payment-receipts").upload(path,file,{contentType:file.type,upsert:false});
   if(upload.error)throw upload.error;
   const {data,error}=await supabase.functions.invoke("payment-workflow",{body:{action:"create_request",product_key:productKey,plan_id:plan.id,country,payer_name:payer,transfer_reference:reference,receipt_path:path,customer_note:note}});
   if(error)throw error;if(data?.error)throw new Error(data.error);
   setDone(true);
  }catch(e){setError(e.message||"Could not submit payment request.");}
  finally{setBusy(false);}
 };
 if(done)return <div style={overlay}><div style={modal}><h2>Payment request submitted</h2><p>Your receipt has been sent for admin review. Your paid plan will not activate until the transfer is verified and approved.</p><button className="btn primary" onClick={onClose}>Close</button></div></div>;
 return <div style={overlay}><div style={modal}>
  <div style={{display:"flex",justifyContent:"space-between",gap:12}}><div><span style={tag}>SECURE BANK TRANSFER</span><h2 style={{margin:"10px 0 4px"}}>Buy {plan.name}</h2><p style={{margin:0,color:"#64748b"}}>{productKey.replaceAll("-"," ")} · Monthly</p></div><button className="btn" onClick={onClose}>Close</button></div>
  <h2 style={{fontSize:30,margin:"18px 0"}}>{money(plan.price)} <small style={{fontSize:13,color:"#64748b"}}>USD</small></h2>
  {!bank?.is_active?<div style={warning}><AlertCircle size={17}/> Payment details are not configured yet. Please contact the website administrator.</div>:<div style={bankBox}><b>{country.trim().toLowerCase()==="pakistan"?"Pay using Raast":"International bank transfer"}</b>{(country.trim().toLowerCase()==="pakistan"?[["Raast ID",bank.raast_id],["Instructions",bank.instructions]]:[["Bank",bank.bank_name],["Account title",bank.account_title],["Account number",bank.account_number],["IBAN",bank.iban],["SWIFT / BIC",bank.swift_bic],["Instructions",bank.instructions]]).filter(x=>x[1]).map(([k,v])=><p key={k} style={{margin:"8px 0"}}><small style={{color:"#64748b"}}>{k}</small><br/><b style={{overflowWrap:"anywhere"}}>{v}</b></p>)}{country.trim().toLowerCase()==="pakistan"&&!bank.raast_id?<p style={{color:"#b42318"}}>Raast ID has not been added by the administrator yet.</p>:null}</div>}
  <form onSubmit={submit} style={{display:"grid",gap:10,marginTop:14}}>
   <label>Country<select required value={country} onChange={e=>setCountry(e.target.value)} style={field}>{["Afghanistan","Albania","Algeria","Andorra","Angola","Antigua and Barbuda","Argentina","Armenia","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cabo Verde","Cambodia","Cameroon","Canada","Central African Republic","Chad","Chile","China","Colombia","Comoros","Congo","Costa Rica","Croatia","Cuba","Cyprus","Czechia","Denmark","Djibouti","Dominica","Dominican Republic","Ecuador","Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia","Eswatini","Ethiopia","Fiji","Finland","France","Gabon","Gambia","Georgia","Germany","Ghana","Greece","Grenada","Guatemala","Guinea","Guinea-Bissau","Guyana","Haiti","Honduras","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kiribati","Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Marshall Islands","Mauritania","Mauritius","Mexico","Micronesia","Moldova","Monaco","Mongolia","Montenegro","Morocco","Mozambique","Myanmar","Namibia","Nauru","Nepal","Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Korea","North Macedonia","Norway","Oman","Pakistan","Palau","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Romania","Russia","Rwanda","Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Samoa","San Marino","Sao Tome and Principe","Saudi Arabia","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","Solomon Islands","Somalia","South Africa","South Korea","South Sudan","Spain","Sri Lanka","Sudan","Suriname","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Timor-Leste","Togo","Tonga","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan","Tuvalu","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Vanuatu","Vatican City","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"].map(name=><option key={name} value={name}>{name}</option>)}</select></label>
   <label>Payer name<input required value={payer} onChange={e=>setPayer(e.target.value)} style={field}/></label>
   <label>Bank transfer reference<input required value={reference} onChange={e=>setReference(e.target.value)} style={field}/></label>
   <label>Receipt (JPG, PNG, WebP or PDF; max 10 MB)<input required type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" onChange={e=>setFile(e.target.files?.[0]||null)} style={field}/></label>
   <label>Note (optional)<textarea value={note} onChange={e=>setNote(e.target.value)} style={{...field,minHeight:70}}/></label>
   {error&&<p style={{color:"#b42318"}}>{error}</p>}
   <button className="btn primary" disabled={busy||!bank?.is_active}>{busy?"Submitting…":"Submit transfer for approval"}</button>
   <small style={{color:"#64748b"}}>Transfers from outside Pakistan depend on your bank's incoming-transfer support, fees and currency conversion. The displayed price is USD; confirm the receiving amount with your bank.</small>
  </form>
 </div></div>;
}

export function AdminPayments({supabase}){
 const [settings,setSettings]=useState({bank_name:"",account_title:"",account_number:"",iban:"",swift_bic:"",raast_id:"",instructions:"",is_active:false});
 const [rows,setRows]=useState([]),[busy,setBusy]=useState(false),[msg,setMsg]=useState(""),[error,setError]=useState("");
 const load=async()=>{
  setBusy(true);setError("");
  const [b,r]=await Promise.all([supabase.from("payment_bank_settings").select("*").eq("id",true).maybeSingle(),supabase.from("payment_requests").select("*").order("created_at",{ascending:false}).limit(100)]);
  if(b.error)setError("Bank settings: "+b.error.message);else if(b.data)setSettings({...settings,...b.data});
  if(r.error)setError(p=>p? p+" | Requests: "+r.error.message:"Requests: "+r.error.message);else setRows(r.data||[]);
  setBusy(false);
 };
 useEffect(()=>{load()},[]);
 const save=async()=>{
  setBusy(true);setMsg("");setError("");
  const {data,error}=await supabase.functions.invoke("payment-workflow",{body:{action:"save_bank_settings",settings}});
  if(error||data?.error)setError(error?.message||data.error);else setMsg("Bank transfer details saved.");
  setBusy(false);
 };
 const review=async(row,status)=>{
  const admin_note=window.prompt(status==="approved"?"Optional approval note:":"Reason for rejection (required):","");
  if(status==="rejected"&&!admin_note?.trim())return;
  setBusy(true);setError("");setMsg("");
  const {data,error}=await supabase.functions.invoke("payment-workflow",{body:{action:"review_request",request_id:row.id,status,admin_note:admin_note||""}});
  if(error||data?.error)setError(error?.message||data.error);else{setMsg(status==="approved"?"Payment approved and product entitlement activated.":"Payment request rejected.");await load();}
  setBusy(false);
 };
 const receipt=async path=>{const {data,error}=await supabase.storage.from("payment-receipts").createSignedUrl(path,300);if(error)setError(error.message);else window.open(data.signedUrl,"_blank","noopener,noreferrer")};
 return <div style={{display:"grid",gap:18}}>
  <section className="adminSurface adminContentPanel"><div className="adminSectionHead"><div><h2>Payment settings</h2><p>Add your Raast ID for Pakistani customers and bank details for international customers. Prices remain in USD.</p></div><span className={settings.is_active?"adminStatusPill":"adminStatusOff"}>{settings.is_active?"PAYMENTS OPEN":"PAYMENTS CLOSED"}</span></div>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}}>
    {["raast_id","bank_name","account_title","account_number","iban","swift_bic"].map(k=><label key={k}>{k.replaceAll("_"," ").toUpperCase()}<input value={settings[k]||""} onChange={e=>setSettings(p=>({...p,[k]:e.target.value}))} style={field}/></label>)}
    <label style={{gridColumn:"1/-1"}}>Payment instructions<textarea value={settings.instructions||""} onChange={e=>setSettings(p=>({...p,instructions:e.target.value}))} style={{...field,minHeight:80}}/></label>
   </div>
   <label style={{display:"flex",gap:8,alignItems:"center",margin:"14px 0"}}><input type="checkbox" checked={!!settings.is_active} onChange={e=>setSettings(p=>({...p,is_active:e.target.checked}))}/> Enable payment checkout</label>
   <button className="btn primary" disabled={busy} onClick={save}><Save size={16}/> Save bank details</button>
  </section>
  <section className="adminSurface adminContentPanel"><div className="adminSectionHead"><div><h2>Customer payment requests</h2><p>Verify each transfer before approving it. Approval creates a product entitlement record.</p></div><button className="btn" onClick={load} disabled={busy}><RefreshCw size={15}/> Refresh</button></div>
   {error&&<p className="adminError">{error}</p>}{msg&&<p className="adminInlineMessage">{msg}</p>}
   {!rows.length?<p className="adminNote">No payment requests yet.</p>:<div className="adminTableWrap"><table className="adminTable"><thead><tr><th>Customer</th><th>Product / plan</th><th>Amount</th><th>Transfer ref</th><th>Receipt</th><th>Status</th><th>Action</th></tr></thead><tbody>{rows.map(row=><tr key={row.id}><td>{row.user_id.slice(0,8)}…<br/><small>{new Date(row.created_at).toLocaleString()}</small></td><td>{row.product_key}<br/><b>{row.plan_name}</b></td><td>{money(row.amount)} {row.currency}</td><td>{row.transfer_reference}</td><td><button className="btn" onClick={()=>receipt(row.receipt_path)}><ExternalLink size={14}/> View</button></td><td>{row.status}</td><td>{row.status==="pending"?<div style={{display:"flex",gap:6}}><button className="btn primary" disabled={busy} onClick={()=>review(row,"approved")}><Check size={14}/> Approve</button><button className="btn" disabled={busy} onClick={()=>review(row,"rejected")}><X size={14}/> Reject</button></div>:row.admin_note||"—"}</td></tr>)}</tbody></table></div>}
  </section>
 </div>;
}
const overlay={position:"fixed",inset:0,zIndex:200,background:"rgba(15,23,42,.65)",display:"grid",placeItems:"center",padding:16};
const modal={background:"#fff",color:"#182033",borderRadius:18,padding:22,width:"min(100%,620px)",maxHeight:"90vh",overflow:"auto",boxShadow:"0 24px 80px #0004"};
const bankBox={background:"#f8fafc",border:"1px solid #e2e8f0",borderRadius:12,padding:14,marginTop:12};
const warning={display:"flex",gap:9,alignItems:"center",padding:12,borderRadius:10,background:"#fff7ed",color:"#9a3412",marginTop:12};
const tag={fontSize:10,letterSpacing:1,fontWeight:900,color:"#dc3545"};
