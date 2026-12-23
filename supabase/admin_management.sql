-- ToolMaster Pro: additive Admin Management schema
-- Run this file once in Supabase Dashboard > SQL Editor.
-- Existing application tables and tool implementations are not replaced.

create or replace function public.is_toolmaster_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.role = 'admin'
  );
$$;

grant execute on function public.is_toolmaster_admin() to authenticated;

create table if not exists public.admin_tool_catalog (
  slug text primary key,
  name text not null,
  category text not null default 'Utility Tools',
  description text not null default '',
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_plan_catalog (
  plan_key text primary key,
  name text not null,
  credits integer not null default 0 check (credits >= 0),
  period text not null default 'monthly',
  price numeric(12,2) not null default 0 check (price >= 0),
  description text not null default '',
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.admin_tool_catalog enable row level security;
alter table public.admin_plan_catalog enable row level security;

drop policy if exists "ToolMaster admins manage tool catalog" on public.admin_tool_catalog;
create policy "ToolMaster admins manage tool catalog"
on public.admin_tool_catalog
for all
to authenticated
using (public.is_toolmaster_admin())
with check (public.is_toolmaster_admin());

drop policy if exists "ToolMaster admins manage plan catalog" on public.admin_plan_catalog;
create policy "ToolMaster admins manage plan catalog"
on public.admin_plan_catalog
for all
to authenticated
using (public.is_toolmaster_admin())
with check (public.is_toolmaster_admin());

grant select, insert, update, delete on public.admin_tool_catalog to authenticated;
grant select, insert, update, delete on public.admin_plan_catalog to authenticated;

-- Allow administrators to view the profile directory and update roles.
drop policy if exists "ToolMaster admins view profiles" on public.profiles;
create policy "ToolMaster admins view profiles"
on public.profiles
for select
to authenticated
using (public.is_toolmaster_admin());

drop policy if exists "ToolMaster admins update profiles" on public.profiles;
create policy "ToolMaster admins update profiles"
on public.profiles
for update
to authenticated
using (public.is_toolmaster_admin())
with check (public.is_toolmaster_admin());

-- Block non-admin users from changing their own role through any existing
-- permissive profile-update policy.
create or replace function public.prevent_profile_role_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role
     and not public.is_toolmaster_admin() then
    raise exception 'Only a ToolMaster Pro administrator can change account roles.';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_profile_role_changes on public.profiles;
create trigger protect_profile_role_changes
before update on public.profiles
for each row
execute function public.prevent_profile_role_escalation();
