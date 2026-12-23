-- ToolMaster Pro: Admin tools catalogue (safe, repeatable migration)
create or replace function public.is_toolmaster_admin()
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='admin'); $$;
grant execute on function public.is_toolmaster_admin() to authenticated;
create table if not exists public.admin_tool_catalog (
 slug text primary key, name text not null, category text not null default 'Utility Tools',
 description text not null default '', is_active boolean not null default true,
 sort_order integer not null default 0, created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.admin_tool_catalog enable row level security;
drop policy if exists "ToolMaster admins manage tool catalog" on public.admin_tool_catalog;
create policy "ToolMaster admins manage tool catalog" on public.admin_tool_catalog
for all to authenticated using(public.is_toolmaster_admin()) with check(public.is_toolmaster_admin());
grant select,insert,update,delete on public.admin_tool_catalog to authenticated;
