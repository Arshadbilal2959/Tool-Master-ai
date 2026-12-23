import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const authorization = req.headers.get("Authorization");
    if (!authorization?.startsWith("Bearer ")) return json({ error: "Authentication required." }, 401);

    const callerClient = createClient(url, anonKey, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: callerData, error: callerError } = await callerClient.auth.getUser();
    if (callerError || !callerData.user) return json({ error: "Your session is invalid or expired." }, 401);

    const adminClient = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: callerProfile, error: profileError } = await adminClient
      .from("profiles").select("role").eq("id", callerData.user.id).maybeSingle();
    if (profileError || callerProfile?.role !== "admin") return json({ error: "Administrator access required." }, 403);

    const body = await req.json();
    const action = body?.action;
    const targetId = body?.user_id;
    if (typeof targetId !== "string" || !targetId || targetId === callerData.user.id) {
      return json({ error: "A different valid user account must be selected." }, 400);
    }

    const { data: target, error: targetError } = await adminClient
      .from("profiles").select("id,role,email").eq("id", targetId).maybeSingle();
    if (targetError || !target) return json({ error: "User profile not found." }, 404);
    if (target.role === "admin") return json({ error: "Admin accounts are protected. Change this account to User first." }, 403);

    if (action === "set_status") {
      if (typeof body.is_active !== "boolean") return json({ error: "is_active must be true or false." }, 400);
      const { error: authError } = await adminClient.auth.admin.updateUserById(targetId, {
        ban_duration: body.is_active ? "none" : "876000h",
      });
      if (authError) return json({ error: "Supabase Auth status update failed: " + authError.message }, 400);
      if (!body.is_active) {
        const { data: sessions, error: sessionsError } = await adminClient.auth.admin.listUserSessions(targetId);
        if (sessionsError) return json({ error: "Account was banned, but active sessions could not be listed: " + sessionsError.message }, 400);
        for (const session of sessions.sessions || []) {
          const { error: revokeError } = await adminClient.auth.admin.signOut(session.access_token, "global");
          if (revokeError) return json({ error: "Account was banned, but an active session could not be revoked: " + revokeError.message }, 400);
        }
      }
      const { error: updateError } = await adminClient.from("profiles")
        .update({ is_active: body.is_active }).eq("id", targetId);
      if (updateError) {
        // Restore the Auth state if the profile update did not complete.
        await adminClient.auth.admin.updateUserById(targetId, { ban_duration: body.is_active ? "876000h" : "none" });
        return json({ error: "Profile status update failed: " + updateError.message }, 400);
      }
      return json({ success: true, is_active: body.is_active });
    }

    if (action === "delete_user") {
      const { error: deleteError } = await adminClient.auth.admin.deleteUser(targetId);
      if (deleteError) return json({ error: "Supabase could not delete this account: " + deleteError.message }, 400);
      return json({ success: true, deleted: true });
    }

    return json({ error: "Unsupported action." }, 400);
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "Unexpected server error." }, 500);
  }
});
