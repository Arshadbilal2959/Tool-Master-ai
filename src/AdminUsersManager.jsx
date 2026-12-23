import React,{useEffect,useMemo,useState} from "react";
import {RefreshCw,Search,ShieldCheck,Users,AlertCircle} from "lucide-react";

export default function AdminUsersManager({supabase,currentUser}){
  const [rows,setRows]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[notice,setNotice]=useState(""),[query,setQuery]=useState(""),[saving,setSaving]=useState("");
  const load=async()=>{
    if(!supabase){setError("Supabase is not configured.");setLoading(false);return;}
    setLoading(true);setError("");setNotice("");
    const {data,error}=await supabase.from("profiles").select("*").order("created_at",{ascending:false}).limit(500);
    if(error){setError(error.message);setRows([]);}else setRows(data||[]);
    setLoading(false);
  };
  useEffect(()=>{load();},[]);
  const filtered=useMemo(()=>rows.filter(r=>[r.full_name,r.username,r.email,r.role,r.id].some(v=>String(v||"").toLowerCase().includes(query.toLowerCase()))),[rows,query]);
  const changeRole=async(row,role)=>{
    if(!supabase||!row?.id||row.id===currentUser?.id||!["admin","user"].includes(role))return;
    const label=row.full_name||row.email||row.username||row.id;
    if(!window.confirm("Change "+label+"'s role to "+role.toUpperCase()+"?"))return;
    setSaving(row.id);setError("");setNotice("");
    const {error}=await supabase.from("profiles").update({role}).eq("id",row.id);
    if(error)setError("Role update failed: "+error.message);
    else{setRows(old=>old.map(x=>x.id===row.id?{...x,role}:x));setNotice("Role updated for "+label+".");}
    setSaving("");
  };
  return <section className="adminSurface adminContentPanel">
    <div className="adminSectionHead"><div><h2>User Management</h2><p>Registered accounts and access roles from the profiles table.</p></div><span className="adminCountTag"><Users size={15}/>{rows.length} users</span></div>
    <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center",marginBottom:16}}>
      <div style={{position:"relative",flex:"1 1 260px"}}><Search size={16} style={{position:"absolute",left:12,top:12,color:"#8992a1"}}/><input aria-label="Search users" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, email, username or role" style={{width:"100%",padding:"10px 12px 10px 36px",border:"1px solid #e5e7eb",borderRadius:9}}/></div>
      <button className="btn" onClick={load} disabled={loading}><RefreshCw size={15}/>{loading?"Loading…":"Refresh users"}</button>
    </div>
    {error&&<p className="adminError"><AlertCircle size={15}/> {error}</p>}
    {notice&&<p className="adminInlineMessage">{notice}</p>}
    {loading?<p className="adminNote">Loading registered users…</p>:filtered.length===0?<p className="adminNote">{rows.length?"No users match your search.":"No profile rows were returned. Check the admin profile permissions migration in Supabase."}</p>:
      <div className="adminTableWrap"><table className="adminTable"><thead><tr><th>User</th><th>Email</th><th>Username</th><th>Role</th><th>Joined</th><th>Manage role</th></tr></thead><tbody>
      {filtered.map(row=><tr key={row.id}><td><b>{row.full_name||"—"}</b><small style={{display:"block",color:"#929aaa",fontSize:10}}>{String(row.id||"").slice(0,8)}…</small></td><td>{row.email||"—"}</td><td>{row.username||"—"}</td><td><span className="adminTableStatus">{row.role||"user"}</span></td><td>{row.created_at?new Date(row.created_at).toLocaleDateString():"—"}</td><td><select aria-label={"Role for "+(row.email||row.id)} value={row.role==="admin"?"admin":"user"} disabled={saving===row.id||row.id===currentUser?.id} onChange={e=>changeRole(row,e.target.value)} style={{padding:"7px 9px",border:"1px solid #e5e7eb",borderRadius:8,background:"#fff"}}><option value="user">User</option><option value="admin">Admin</option></select>{row.id===currentUser?.id&&<small style={{display:"block",color:"#929aaa"}}>Current admin</small>}</td></tr>)}
      </tbody></table></div>}
    <p className="adminNote"><ShieldCheck size={14}/> Your own admin role is locked here to prevent accidental lockout. Role changes require the database admin policy migration.</p>
  </section>;
}