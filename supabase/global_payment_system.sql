-- ToolMaster Pro: Global manual bank-transfer payments (USD)
-- Safe, repeatable migration. Run in Supabase SQL Editor before enabling checkout.

create table if not exists public.payment_bank_settings (
  id boolean primary key default true check (id = true),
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
create policy "Active bank details readable by signed-in users"
  on public.payment_bank_settings for select to authenticated
  using (is_active = true or public.is_toolmaster_admin());
drop policy if exists "Admins manage bank details" on public.payment_bank_settings;
create policy "Admins manage bank details"
  on public.payment_bank_settings for all to authenticated
  using (public.is_toolmaster_admin()) with check (public.is_toolmaster_admin());
grant select, insert, update, delete on public.payment_bank_settings to authenticated;

create table if not exists public.payment_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_key text not null,
  plan_id text not null,
  plan_name text not null,
  amount numeric(12,2) not null check (amount > 0),
  currency text not null default 'USD' check (currency = 'USD'),
  customer_country text not null default '',
  payer_name text not null default '',
  transfer_reference text not null default '',
  receipt_path text not null,
  customer_note text not null default '',
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  admin_note text not null default '',
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists payment_requests_user_created_idx
  on public.payment_requests(user_id, created_at desc);
create index if not exists payment_requests_status_created_idx
  on public.payment_requests(status, created_at desc);

alter table public.payment_requests enable row level security;
drop policy if exists "Customers create their own payment requests" on public.payment_requests;
create policy "Customers create their own payment requests"
  on public.payment_requests for insert to authenticated
  with check (
    auth.uid() = user_id and status = 'pending'
    and reviewed_by is null and reviewed_at is null
  );
drop policy if exists "Customers read their own payment requests" on public.payment_requests;
create policy "Customers read their own payment requests"
  on public.payment_requests for select to authenticated
  using (auth.uid() = user_id or public.is_toolmaster_admin());
drop policy if exists "Admins review payment requests" on public.payment_requests;
create policy "Admins review payment requests"
  on public.payment_requests for update to authenticated
  using (public.is_toolmaster_admin())
  with check (public.is_toolmaster_admin());
grant select, insert, update on public.payment_requests to authenticated;

-- Private receipt storage. Each customer uploads into a folder named with their auth user ID.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('payment-receipts', 'payment-receipts', false, 10485760,
        array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do update set
  public = false,
  file_size_limit = 10485760,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','application/pdf'];

drop policy if exists "Customers upload their own payment receipts" on storage.objects;
create policy "Customers upload their own payment receipts"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'payment-receipts'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
drop policy if exists "Customers and admins read payment receipts" on storage.objects;
create policy "Customers and admins read payment receipts"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'payment-receipts'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_toolmaster_admin()
    )
  );
drop policy if exists "Customers delete their own pending receipt files" on storage.objects;
create policy "Customers delete their own pending receipt files"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'payment-receipts'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

comment on table public.payment_requests is
  'USD-denominated manual transfer requests for ToolMaster Pro products. Approval is an admin action; entitlements must be activated by the application workflow.';
