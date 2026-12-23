-- ToolMaster Pro: secure admin access to the user directory and role updates.
-- Run in Supabase SQL Editor as project owner.
create or replace function public.is_toolmaster_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  );
$$;
grant execute on function public.is_toolmaster_admin() to authenticated;

alter table public.profiles enable row level security;
drop policy if exists "ToolMaster admins can read profiles" on public.profiles;
create policy "ToolMaster admins can read profiles"
on public.profiles for select to authenticated
using (public.is_toolmaster_admin());

drop policy if exists "ToolMaster admins can update profiles" on public.profiles;
create policy "ToolMaster admins can update profiles"
on public.profiles for update to authenticated
using (public.is_toolmaster_admin())
with check (public.is_toolmaster_admin());

-- A user cannot grant themselves admin privileges by editing their own profile.
create or replace function public.prevent_profile_role_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role
     and auth.uid() = old.id
     and not public.is_toolmaster_admin() then
    raise exception 'You are not allowed to change your own role';
  end if;
  return new;
end;
$$;
drop trigger if exists prevent_profile_role_escalation on public.profiles;
create trigger prevent_profile_role_escalation
before update of role on public.profiles
for each row execute function public.prevent_profile_role_escalation();
