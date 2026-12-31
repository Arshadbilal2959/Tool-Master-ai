-- ToolMaster Pro: global USD manual bank-transfer payment workflow
-- Run this migration once in Supabase SQL Editor before enabling checkout.
create or replace function public.is_toolmaster_admin()
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='admin'); $$;
revoke all on function public.is_toolmaster_admin() from public;
grant execute on function public.is_toolmaster_admin() to authenticated;

create table if not exists public.payment_bank_settings (
 id boolean primary key default true check(id=true), bank_name text not null default '',
 account_title text not null default '', account_number text not null default '',
 iban text not null default '', swift_bic text not null default '', raast_id text not null default '', instructions text not null default '',
 is_active boolean not null default false, updated_at timestamptz not null default now(),
 updated_by uuid references auth.users(id)
);
alter table public.payment_bank_settings add column if not exists raast_id text not null default '';
alter table public.payment_bank_settings enable row level security;
drop policy if exists "Active bank details readable by signed-in users" on public.payment_bank_settings;
create policy "Active bank details readable by signed-in users" on public.payment_bank_settings for select to authenticated using(is_active or public.is_toolmaster_admin());
drop policy if exists "Admins manage bank details" on public.payment_bank_settings;
create policy "Admins manage bank details" on public.payment_bank_settings for all to authenticated using(public.is_toolmaster_admin()) with check(public.is_toolmaster_admin());
grant select,insert,update,delete on public.payment_bank_settings to authenticated;

create table if not exists public.payment_requests (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 product_key text not null, plan_id text not null, plan_name text not null,
 amount numeric(12,2) not null check(amount>0), currency text not null default 'USD' check(currency='USD'),
 customer_country text not null default '', payer_name text not null default '', transfer_reference text not null default '',
 receipt_path text not null, customer_note text not null default '',
 status text not null default 'pending' check(status in('pending','approved','rejected')),
 admin_note text not null default '', reviewed_by uuid references auth.users(id), reviewed_at timestamptz,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists payment_requests_user_created_idx on public.payment_requests(user_id,created_at desc);
create index if not exists payment_requests_status_created_idx on public.payment_requests(status,created_at desc);
alter table public.payment_requests enable row level security;
drop policy if exists "Customers create their own payment requests" on public.payment_requests;
drop policy if exists "Customers read their own payment requests" on public.payment_requests;
create policy "Customers read their own payment requests" on public.payment_requests for select to authenticated using(auth.uid()=user_id or public.is_toolmaster_admin());
drop policy if exists "Admins review payment requests" on public.payment_requests;
create policy "Admins review payment requests" on public.payment_requests for update to authenticated using(public.is_toolmaster_admin()) with check(public.is_toolmaster_admin());
revoke insert,update,delete on public.payment_requests from anon,authenticated;
grant select on public.payment_requests to authenticated;

-- Separate entitlements allow one customer to buy different products without overwriting another product's plan.
create table if not exists public.product_entitlements (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 product_key text not null, plan_id text not null, plan_name text not null,
 status text not null default 'active' check(status in('active','expired','cancelled')),
 current_period_start timestamptz not null, current_period_end timestamptz not null,
 source_payment_request uuid unique references public.payment_requests(id),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 unique(user_id,product_key)
);
create index if not exists product_entitlements_user_idx on public.product_entitlements(user_id,status);
alter table public.product_entitlements enable row level security;
drop policy if exists "Users read own product entitlements" on public.product_entitlements;
create policy "Users read own product entitlements" on public.product_entitlements for select to authenticated using(auth.uid()=user_id or public.is_toolmaster_admin());
grant select on public.product_entitlements to authenticated;
revoke insert,update,delete on public.product_entitlements from anon,authenticated;

-- Atomic admin review: lock request, activate product entitlement and record decision in one transaction.
create or replace function public.admin_review_payment_request(p_request_id uuid,p_status text,p_admin_note text,p_admin_id uuid)
returns jsonb language plpgsql security definer set search_path=public,pg_temp
as $$
declare r public.payment_requests%rowtype; v_start timestamptz:=now(); v_end timestamptz:=now()+interval '1 month';
begin
 if p_status not in ('approved','rejected') then raise exception 'Invalid review status'; end if;
 if not exists(select 1 from public.profiles where id=p_admin_id and role='admin') then raise exception 'Administrator access required'; end if;
 select * into r from public.payment_requests where id=p_request_id for update;
 if not found then raise exception 'Payment request not found'; end if;
 if r.status<>'pending' then raise exception 'Payment request has already been reviewed'; end if;
 if p_status='approved' then
  insert into public.product_entitlements(user_id,product_key,plan_id,plan_name,status,current_period_start,current_period_end,source_payment_request,updated_at)
  values(r.user_id,r.product_key,r.plan_id,r.plan_name,'active',v_start,v_end,r.id,now())
  on conflict(user_id,product_key) do update set plan_id=excluded.plan_id,plan_name=excluded.plan_name,status='active',
   current_period_start=excluded.current_period_start,current_period_end=excluded.current_period_end,
   source_payment_request=excluded.source_payment_request,updated_at=now();
 end if;
 update public.payment_requests set status=p_status,admin_note=left(coalesce(p_admin_note,''),1000),reviewed_by=p_admin_id,reviewed_at=now(),updated_at=now() where id=r.id;
 return jsonb_build_object('success',true,'status',p_status,'entitlement_activated',p_status='approved');
end; $$;
revoke all on function public.admin_review_payment_request(uuid,text,text,uuid) from public,anon,authenticated;
grant execute on function public.admin_review_payment_request(uuid,text,text,uuid) to service_role;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('payment-receipts','payment-receipts',false,10485760,array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict(id) do update set public=false,file_size_limit=10485760,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists "Customers upload their own payment receipts" on storage.objects;
create policy "Customers upload their own payment receipts" on storage.objects for insert to authenticated with check(bucket_id='payment-receipts' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "Customers and admins read payment receipts" on storage.objects;
create policy "Customers and admins read payment receipts" on storage.objects for select to authenticated using(bucket_id='payment-receipts' and ((storage.foldername(name))[1]=auth.uid()::text or public.is_toolmaster_admin()));
