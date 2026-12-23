import React,{useEffect,useMemo,useState} from "react";
import {RefreshCw,Search,ShieldCheck,Users,AlertCircle,Eye,Lock,Unlock,Trash2,X} from "lucide-react";

export default function AdminUsersManager({supabase,currentUser}){
  const [rows,setRows]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[notice,setNotice]=useState(""),[query,setQuery]=useState(""),[saving,setSaving]=useState(""),[details,setDetails]=useState(null);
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
  const manageStatus=async(row,is_active)=>{
    if(!supabase||!row?.id||row.id===currentUser?.id||row.role==="admin")return;
    const label=row.full_name||row.email||row.username||row.id;
    const action=is_active?"unblock":"block";
    if(!window.confirm("Are you sure you want to "+action+" "+label+"?"))return;
    setSaving(row.id);setError("");setNotice("");
    try{
      const {data,error}=await supabase.functions.invoke("admin-user-management",{body:{action:"set_status",user_id:row.id,is_active}});
      if(error)throw new Error(error.message||"Secure account action failed.");
      if(data?.error)throw new Error(data.error);
      setRows(old=>old.map(x=>x.id===row.id?{...x,is_active}:x));
      setNotice(label+" has been "+(is_active?"unblocked and activated.":"blocked.") );
    }catch(e){setError("Account status update failed: "+(e.message||"Unknown error")+". Confirm the SQL migration and Edge Function are deployed.");}
    finally{setSaving("");}
  };
  const deleteUser=async(row)=>{
    if(!supabase||!row?.id||row.id===currentUser?.id||row.role==="admin")return;
    const label=row.full_name||row.email||row.username||row.id;
    if(!window.confirm("PERMANENTLY delete "+label+"? This removes the Supabase Auth account and cannot be undone."))return;
    const confirmation=window.prompt('Type DELETE to permanently remove "'+label+'".');
    if(confirmation!=="DELETE")return;
    setSaving(row.id);setError("");setNotice("");
    try{
      const {data,error}=await supabase.functions.invoke("admin-user-management",{body:{action:"delete_user",user_id:row.id}});
      if(error)throw new Error(error.message||"Secure deletion failed.");
      if(data?.error)throw new Error(data.error);
      setRows(old=>old.filter(x=>x.id!==row.id));
      if(details?.id===row.id)setDetails(null);
      setNotice(label+" was permanently deleted.");
    }catch(e){setError("Delete failed: "+(e.message||"Unknown error")+". Ensure the secure Edge Function is deployed.");}
    finally{setSaving("");}
  };
  const cell=(v)=>v||"—";
  return <section className="adminSurface adminContentPanel">
    <div className="adminSectionHead"><div><h2>User Management</h2><p>Review accounts, access roles and account status.</p></div><span className="adminCountTag"><Users size={15}/>{rows.length} users</span></div>
    <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center",marginBottom:16}}>
      <div style={{position:"relative",flex:"1 1 260px"}}><Search size={16} style={{position:"absolute",left:12,top:12,color:"#8992a1"}}/><input aria-label="Search users" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, email, username or role" style={{width:"100%",padding:"10px 12px 10px 36px",border:"1px solid #e5e7eb",borderRadius:9}}/></div>
      <button className="btn" onClick={load} disabled={loading}><RefreshCw size={15}/>{loading?"Loading…":"Refresh users"}</button>
    </div>
    {error&&<p className="adminError"><AlertCircle size={15}/> {error}</p>}
    {notice&&<p className="adminInlineMessage">{notice}</p>}
    {loading?<p className="adminNote">Loading registered users…</p>:filtered.length===0?<p className="adminNote">{rows.length?"No users match your search.":"No profile rows were returned. Check the admin profile permissions migration in Supabase."}</p>:
      <div className="adminTableWrap"><table className="adminTable"><thead><tr><th>User</th><th>Email</th><th>Username</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead><tbody>
      {filtered.map(row=><tr key={row.id}>
        <td><b>{row.full_name||"—"}</b><small style={{display:"block",color:"#929aaa",fontSize:10}}>{String(row.id||"").slice(0,8)}…</small></td>
        <td>{row.email||"—"}</td><td>{row.username||"—"}</td>
        <td><span className="adminTableStatus">{row.role||"user"}</span></td>
        <td><span className="adminTableStatus" style={{color:row.is_active===false?"#b42318":"#15803d"}}>{row.is_active===false?"Blocked":"Active"}</span></td>
        <td>{row.created_at?new Date(row.created_at).toLocaleDateString():"—"}</td>
        <td><div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}}>
          <button className="btn" style={{padding:"6px 8px"}} onClick={()=>setDetails(row)} title="View user details"><Eye size={14}/> Details</button>
          <select aria-label={"Role for "+(row.email||row.id)} value={row.role==="admin"?"admin":"user"} disabled={saving===row.id||row.id===currentUser?.id} onChange={e=>changeRole(row,e.target.value)} style={{padding:"7px 9px",border:"1px solid #e5e7eb",borderRadius:8,background:"#fff"}}><option value="user">User</option><option value="admin">Admin</option></select>
          {row.id!==currentUser?.id&&row.role!=="admin"&&<>
            <button className="btn" style={{padding:"6px 8px"}} disabled={saving===row.id} onClick={()=>manageStatus(row,row.is_active===false)}>{row.is_active===false?<><Unlock size={14}/> Unblock</>:<><Lock size={14}/> Block</>}</button>
            <button className="btn" style={{padding:"6px 8px",color:"#b42318"}} disabled={saving===row.id} onClick={()=>deleteUser(row)}><Trash2 size={14}/> Delete</button>
          </>}
          {saving===row.id&&<small>Working…</small>}
        </div>{row.id===currentUser?.id&&<small style={{display:"block",color:"#929aaa"}}>Current admin (protected)</small>}</td>
      </tr>)}
      </tbody></table></div>}
    <p className="adminNote"><ShieldCheck size={14}/> Admin accounts and your current account are protected from block/delete actions. Demote another admin to User before managing that account.</p>
    <p className="adminNote">Block/unblock and permanent deletion require the database migration and secure Supabase Edge Function described in the setup instructions.</p>
    {details&&<div role="dialog" aria-modal="true" aria-label="User details" style={{position:"fixed",inset:0,zIndex:10000,background:"rgba(15,23,42,.55)",display:"grid",placeItems:"center",padding:16}} onMouseDown={()=>setDetails(null)}>
      <div style={{background:"#fff",borderRadius:16,padding:22,width:"min(100%,520px)",boxShadow:"0 20px 60px rgba(0,0,0,.25)"}} onMouseDown={e=>e.stopPropagation()}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}><h2 style={{margin:0}}>User details</h2><button className="btn" onClick={()=>setDetails(null)} aria-label="Close details"><X size={17}/></button></div>
        <div style={{display:"grid",gridTemplateColumns:"minmax(110px, .7fr) 1.3fr",gap:"12px 16px",marginTop:20}}>
          <b>Name</b><span>{cell(details.full_name)}</span><b>Email</b><span>{cell(details.email)}</span><b>Username</b><span>{cell(details.username)}</span><b>Role</b><span>{cell(details.role)}</span><b>Status</b><span>{details.is_active===false?"Blocked":"Active"}</span><b>User ID</b><span style={{overflowWrap:"anywhere",fontSize:12}}>{cell(details.id)}</span><b>Joined</b><span>{details.created_at?new Date(details.created_at).toLocaleString():"—"}</span>
        </div>
      </div>
    </div>}
  </section>;
}
