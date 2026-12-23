import React,{useEffect,useMemo,useState} from "react";
import {Plus,Save,Trash2,RefreshCw,Power,Search,X} from "lucide-react";

const CATEGORIES=["AI & Video","AI & Education","PDF Tools","Image Tools","SEO & Marketing","Text Tools","Developer Tools","Security Tools","Calculator Tools","Utility Tools","Productivity"];

export default function AdminToolsManager({supabase,tools=[]}){
 const [rows,setRows]=useState([]),[loading,setLoading]=useState(true),[saving,setSaving]=useState(false),[formOpen,setFormOpen]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState(""),[query,setQuery]=useState(""),[editing,setEditing]=useState(null);
 const blank={slug:"",name:"",category:"Utility Tools",description:"",is_active:true,sort_order:0};
 const [form,setForm]=useState(blank);
 const load=async()=>{
  if(!supabase){setError("Supabase is not configured.");setLoading(false);return;}
  setLoading(true);setError("");setNotice("");
  const {data,error}=await supabase.from("admin_tool_catalog").select("*").order("sort_order",{ascending:true}).order("name",{ascending:true});
  if(error){setError("Tool catalogue load failed: "+error.message);setRows([]);setLoading(false);return;}
  if((data||[]).length===0&&tools.length){
   const seed=tools.map((t,i)=>({slug:String(t[3]||"").trim(),name:String(t[0]||""),category:String(t[1]||"Utility Tools"),description:String(t[2]||""),is_active:true,sort_order:i})).filter(t=>t.slug&&t.name);
   const {data:seeded,error:seedError}=await supabase.from("admin_tool_catalog").upsert(seed,{onConflict:"slug"}).select("*");
   if(seedError){setError("Catalogue is empty and initial setup failed: "+seedError.message);setRows([]);}else{setRows(seeded||[]);setNotice("Existing website tools were added to the admin catalogue.");}
  }else setRows(data||[]);
  setLoading(false);
 };
 useEffect(()=>{load();},[]);
 const filtered=useMemo(()=>rows.filter(r=>(r.name+" "+r.category+" "+r.slug).toLowerCase().includes(query.toLowerCase())),[rows,query]);
 const begin=(row)=>{setEditing(row?.slug||null);setForm(row?{...row}:{...blank,sort_order:rows.length});setFormOpen(true);setError("");setNotice("");};
 const save=async()=>{
  const slug=form.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g,"-").replace(/^-|-$/g,"");
  if(!slug||!form.name.trim()){setError("Tool name and unique slug are required.");return;}
  setSaving(true);setError("");setNotice("");
  const payload={slug,name:form.name.trim(),category:form.category,description:form.description.trim(),is_active:!!form.is_active,sort_order:Number(form.sort_order)||0,updated_at:new Date().toISOString()};
  const {error}=await supabase.from("admin_tool_catalog").upsert(payload,{onConflict:"slug"});
  if(error)setError("Save failed: "+error.message);else{setNotice(editing?"Tool details updated in admin catalogue.":"Tool entry added to admin catalogue.");setEditing(null);setForm(blank);setFormOpen(false);await load();}
  setSaving(false);
 };
 const toggle=async row=>{
  const {error}=await supabase.from("admin_tool_catalog").update({is_active:!row.is_active,updated_at:new Date().toISOString()}).eq("slug",row.slug);
  if(error)setError("Status update failed: "+error.message);else{setRows(prev=>prev.map(x=>x.slug===row.slug?{...x,is_active:!x.is_active}:x));setNotice(row.name+" status updated in admin catalogue.");}
 };
 const remove=async row=>{
  if(!window.confirm("Remove "+row.name+" from the admin catalogue? This does not delete its source code or executable tool."))return;
  const {error}=await supabase.from("admin_tool_catalog").delete().eq("slug",row.slug);
  if(error)setError("Delete failed: "+error.message);else{setRows(prev=>prev.filter(x=>x.slug!==row.slug));setNotice("Entry removed from admin catalogue.");}
 };
 return <section className="adminSurface adminContentPanel">
  <div className="adminSectionHead"><div><h2>Tool Management</h2><p>Manage catalogue details and availability records.</p></div><span className="adminCountTag">{rows.length} entries</span></div>
  <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:16}}>
   <button className="btn primary" onClick={()=>begin(null)}><Plus size={16}/> Add tool</button>
   <button className="btn" onClick={load} disabled={loading}><RefreshCw size={15}/> Refresh</button>
   <input aria-label="Search tools" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tool name, category or slug" style={{flex:"1 1 220px",minWidth:180,padding:"10px 12px",border:"1px solid #d8dee8",borderRadius:9}}/>
  </div>
  {error&&<p className="adminError" role="alert">{error}</p>}{notice&&<p className="adminNote" role="status">{notice}</p>}
  {formOpen?<div style={{border:"1px solid #dbe2ec",borderRadius:12,padding:16,marginBottom:18,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:12}}>
   <label>Tool name<input value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} placeholder="e.g. Image Optimizer" style={field}/></label>
   <label>Slug / ID<input value={form.slug} disabled={editing!==null} onChange={e=>setForm(p=>({...p,slug:e.target.value}))} placeholder="image-optimizer" style={field}/></label>
   <label>Category<select value={form.category} onChange={e=>setForm(p=>({...p,category:e.target.value}))} style={field}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></label>
   <label>Sort order<input type="number" value={form.sort_order} onChange={e=>setForm(p=>({...p,sort_order:e.target.value}))} style={field}/></label>
   <label style={{gridColumn:"1/-1"}}>Description<textarea value={form.description} onChange={e=>setForm(p=>({...p,description:e.target.value}))} rows="2" style={{...field,width:"100%"}}/></label>
   <label style={{display:"flex",alignItems:"center",gap:8}}><input type="checkbox" checked={form.is_active} onChange={e=>setForm(p=>({...p,is_active:e.target.checked}))}/> Active in catalogue</label>
   <div style={{display:"flex",gap:8,alignItems:"end"}}><button className="btn primary" onClick={save} disabled={saving}><Save size={15}/>{saving?"Saving…":"Save tool"}</button><button className="btn" onClick={()=>{setEditing(null);setForm(blank);setFormOpen(false)}}><X size={15}/> Cancel</button></div>
  </div>:null}
  {loading?<p className="adminNote">Loading catalogue…</p>:filtered.length===0?<p className="adminNote">No catalogue entries found. Add a tool or refresh.</p>:<div className="adminTableWrap"><table className="adminTable"><thead><tr><th>Tool</th><th>Category</th><th>Status</th><th>Actions</th></tr></thead><tbody>{filtered.map(row=><tr key={row.slug}><td><b>{row.name}</b><br/><small>{row.slug}</small><br/><small>{row.description}</small></td><td>{row.category}</td><td><span className="adminTableStatus">{row.is_active?"Active":"Inactive"}</span></td><td><div style={{display:"flex",gap:6,flexWrap:"wrap"}}><button className="btn" onClick={()=>begin(row)}>Edit</button><button className="btn" onClick={()=>toggle(row)}><Power size={14}/>{row.is_active?"Deactivate":"Activate"}</button><button className="btn" onClick={()=>remove(row)}><Trash2 size={14}/>Remove</button></div></td></tr>)}</tbody></table></div>}
  <p className="adminNote">Important: these controls manage the database catalogue only. Adding a catalogue record does not generate new tool functionality, and removing a record does not delete existing source code. Public-site visibility is not changed in this phase.</p>
 </section>;
}
const field={display:"block",width:"100%",boxSizing:"border-box",marginTop:5,padding:"10px 11px",border:"1px solid #d8dee8",borderRadius:8,background:"#fff",color:"#172033"};
