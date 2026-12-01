-- Akmam Charity Organization: database schema. Paste into Supabase > SQL Editor > Run.

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text not null default '',
  monthly_pledge int not null default 100 check (monthly_pledge >= 100),
  role text not null default 'member' check (role in ('member','finance','admin')),
  created_at timestamptz not null default now()
);

create table public.donations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete restrict,
  amount int not null check (amount > 0),
  purpose text not null default 'General fund',
  method text not null default 'Bank',
  transaction_id text not null,
  status text not null default 'pending' check (status in ('pending','confirmed','rejected')),
  receipt_no text unique,
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (method, transaction_id)
);

create table public.audit_log (
  id bigserial primary key,
  actor uuid references public.profiles(id),
  action text not null,
  donation_id uuid,
  created_at timestamptz not null default now()
);

create sequence public.receipt_seq;

-- Helpers
create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role in ('admin','finance'))
$$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, full_name, phone, monthly_pledge)
  values (new.id,
          coalesce(new.raw_user_meta_data->>'full_name',''),
          coalesce(new.raw_user_meta_data->>'phone',''),
          greatest(100, coalesce((new.raw_user_meta_data->>'monthly_pledge')::int, 100)));
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

-- Staff confirm or reject a donation. A staff member cannot review their own donation.
create or replace function public.review_donation(did uuid, approve boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_staff() then raise exception 'Not allowed'; end if;
  update donations set
    status = case when approve then 'confirmed' else 'rejected' end,
    receipt_no = case when approve then 'AKM-' || lpad(nextval('receipt_seq')::text, 6, '0') else null end,
    reviewed_by = auth.uid(), reviewed_at = now()
  where id = did and status = 'pending' and user_id <> auth.uid();
  if not found then raise exception 'Donation is not pending, or you cannot review your own'; end if;
  insert into audit_log (actor, action, donation_id)
  values (auth.uid(), case when approve then 'confirmed' else 'rejected' end, did);
end $$;

-- Public totals for the website (no personal data)
create or replace function public.public_stats() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'members', (select count(*) from profiles),
    'confirmed_total', (select coalesce(sum(amount),0) from donations where status = 'confirmed'))
$$;

revoke all on function public.is_staff() from public;
revoke all on function public.review_donation(uuid, boolean) from public;
grant execute on function public.is_staff() to authenticated;
grant execute on function public.review_donation(uuid, boolean) to authenticated;
grant execute on function public.public_stats() to anon, authenticated;

-- Row Level Security: this is what keeps member data private
alter table public.profiles enable row level security;
alter table public.donations enable row level security;
alter table public.audit_log enable row level security;

create policy "read own or staff" on public.profiles for select using (id = auth.uid() or is_staff());
create policy "update own" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
revoke update on public.profiles from anon, authenticated;
grant update (full_name, phone, monthly_pledge) on public.profiles to authenticated;

create policy "read own or staff" on public.donations for select using (user_id = auth.uid() or is_staff());
create policy "insert own pending" on public.donations for insert
  with check (user_id = auth.uid() and status = 'pending' and receipt_no is null and reviewed_by is null and reviewed_at is null);

create policy "staff read audit" on public.audit_log for select using (is_staff());
