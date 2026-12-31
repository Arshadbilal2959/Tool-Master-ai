import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
const PLANS:Record<string,Record<string,{name:string;price:number}>>={
 "student-ai-helper":{"silver":{name:"Silver",price:5},"gold":{name:"Gold",price:15},"demand":{name:"Demand",price:49},"platinum":{name:"Platinum",price:99}},
 "text-to-video":{"video-starter":{name:"Starter",price:9},"video-pro":{name:"Pro",price:29},"video-business":{name:"Business",price:79},"video-platinum":{name:"Platinum",price:199}},
 "seo-genius":{"basic":{name:"Basic",price:9.99},"popular":{name:"Popular",price:19.99},"premium":{name:"Premium",price:39.99}}
};
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return json({error:"Method not allowed."},405);
 try{
  const url=Deno.env.get("SUPABASE_URL")!,anon=Deno.env.get("SUPABASE_ANON_KEY")!,service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const auth=req.headers.get("Authorization");if(!auth?.startsWith("Bearer "))return json({error:"Sign in required."},401);
  const caller=createClient(url,anon,{global:{headers:{Authorization:auth}},auth:{persistSession:false,autoRefreshToken:false}});
  const {data:{user},error:userError}=await caller.auth.getUser();if(userError||!user)return json({error:"Invalid session."},401);
  const db=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
  const body=await req.json();
  const adminCheck=async()=>{const {data,error}=await db.from("profiles").select("role").eq("id",user.id).maybeSingle();return !error&&data?.role==="admin"};
  if(body.action==="create_request"){
   const product=String(body.product_key||""),plan=PLANS[product]?.[String(body.plan_id||"")];if(!plan)return json({error:"Plan not found or not available for purchase."},400);
   const path=String(body.receipt_path||"");if(!path.startsWith(user.id+"/"))return json({error:"Receipt path does not belong to your account."},400);
   const {data:bank}=await db.from("payment_bank_settings").select("is_active,raast_id").eq("id",true).maybeSingle();if(!bank?.is_active)return json({error:"Bank transfer checkout is disabled."},400);
   const {data:receipt,error:receiptError}=await db.storage.from("payment-receipts").createSignedUrl(path,60);if(receiptError||!receipt)return json({error:"Receipt upload could not be verified."},400);
   const {data:pending}=await db.from("payment_requests").select("id").eq("user_id",user.id).eq("status","pending").limit(1);if(pending?.length)return json({error:"You already have a pending payment request. Wait for review."},409);
   const {data,error}=await db.from("payment_requests").insert({user_id:user.id,product_key:product,plan_id:String(body.plan_id),plan_name:plan.name,amount:plan.price,currency:"USD",customer_country:String(body.country||"").slice(0,100),payer_name:String(body.payer_name||"").slice(0,160),transfer_reference:String(body.transfer_reference||"").slice(0,160),receipt_path:path,customer_note:String(body.customer_note||"").slice(0,1000)}).select("id,status,amount,currency").single();
   if(error)return json({error:error.message},400);return json({success:true,request:data});
  }
  if(body.action==="save_bank_settings"){
   if(!(await adminCheck()))return json({error:"Administrator access required."},403);const s=body.settings||{};
   const {error}=await db.from("payment_bank_settings").upsert({id:true,bank_name:String(s.bank_name||"").slice(0,160),account_title:String(s.account_title||"").slice(0,160),account_number:String(s.account_number||"").slice(0,100),iban:String(s.iban||"").slice(0,100),swift_bic:String(s.swift_bic||"").slice(0,30),raast_id:String(s.raast_id||"").slice(0,160),instructions:String(s.instructions||"").slice(0,2000),is_active:!!s.is_active,updated_at:new Date().toISOString(),updated_by:user.id},{onConflict:"id"});if(error)return json({error:error.message},400);return json({success:true});
  }
  if(body.action==="review_request"){
   if(!(await adminCheck()))return json({error:"Administrator access required."},403);const id=String(body.request_id||""),status=String(body.status||"");if(!id||!["approved","rejected"].includes(status))return json({error:"Invalid review action."},400);
   const {data,error}=await db.rpc("admin_review_payment_request",{p_request_id:id,p_status:status,p_admin_note:String(body.admin_note||"").slice(0,1000),p_admin_id:user.id});if(error)return json({error:error.message},400);if(data?.error)return json({error:data.error},409);return json({success:true,result:data});
  }
  return json({error:"Unsupported action."},400);
 }catch(e){return json({error:e instanceof Error?e.message:"Unexpected server error."},500)}
});
