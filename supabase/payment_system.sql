-- ToolMaster Pro global USD manual bank-transfer payments
-- Run once in Supabase SQL Editor. Existing subscriptions are preserved.
create or replace function public.is_toolmaster_admin()
returns boolean language sql stable security definer
set search_path = public, pg_temp
as $$
  select exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin');
$$;
revoke all on function public.is_toolmaster_admin() from public;
grant execute on function public.is_toolmaster_admin() to authenticated;

create table if not exists public.payment_bank_settings (
 id boolean primary key default true check(id=true),
 bank_name text not null default '',
 account_title text not null default '',
 account_number text not null default '',
 iban text not null default '',
 swift_bic text not null default '',
 instructions text not null default '',
 is_active boolean not null default false,
 updated_at timestamptz not null default now(),
 updated_by uuid references auth.users(id)
);
alter table public.payment_bank_settings enable row level security;
drop policy if exists "Active bank details readable by signed-in users" on public.payment_bank_settings;
create policy "Active bank details readable by signed-in users" on public.payment_bank_settings for select to authenticated using(is_active or public.is_toolmaster_admin());
grant select on public.payment_bank_settings to authenticated;

create table if not exists public.payment_requests (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 product_key text not null,
 plan_id text not null,
 plan_name text not null,
 amount numeric(12,2) not null check(amount>0),
 currency text not null default 'USD' check(currency='USD'),
 customer_country text not null default '',
 payer_name text not null default '',
 transfer_reference text not null default '',
 receipt_path text not null,
 customer_note text not null default '',
 status text not null default 'pending' check(status in('pending','approved','rejected')),
 admin_note text not null default '',
 reviewed_by uuid references auth.users(id),
 reviewed_at timestamptz,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists payment_requests_user_created_idx on public.payment_requests(user_id,created_at desc);
create index if not exists payment_requests_status_created_idx on public.payment_requests(status,created_at desc);
alter table public.payment_requests enable row level security;
drop policy if exists "Customers read own payment requests" on public.payment_requests;
create policy "Customers read own payment requests" on public.payment_requests for select to authenticated using(auth.uid()=user_id or public.is_toolmaster_admin());
grant select on public.payment_requests to authenticated;

create table if not exists public.product_entitlements (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 product_key text not null,
 plan_id text not null,
 plan_name text not null,
 status text not null default 'active' check(status in('active','expired','cancelled')),
 current_period_start timestamptz not null,
 current_period_end timestamptz not null,
 source_payment_request uuid unique references public.payment_requests(id),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 unique(user_id,product_key)
);
create index if not exists product_entitlements_user_idx on public.product_entitlements(user_id,status);
alter table public.product_entitlements enable row level security;
drop policy if exists "Users read own product entitlements" on public.product_entitlements;
create policy "Users read own product entitlements" on public.product_entitlements for select to authenticated using(auth.uid()=user_id or public.is_toolmaster_admin());
grant select on public.product_entitlements to authenticated;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('payment-receipts','payment-receipts',false,10485760,array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict(id) do update set public=false,file_size_limit=10485760,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists "Customers upload own payment receipts" on storage.objects;
create policy "Customers upload own payment receipts" on storage.objects for insert to authenticated with check(bucket_id='payment-receipts' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "Customers read own payment receipts" on storage.objects;
create policy "Customers read own payment receipts" on storage.objects for select to authenticated using(bucket_id='payment-receipts' and ((storage.foldername(name))[1]=auth.uid()::text or public.is_toolmaster_admin()));
