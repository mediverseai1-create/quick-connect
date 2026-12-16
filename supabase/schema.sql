-- QuickConnect schema. Run once in Supabase: SQL Editor > New query.
create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  company text not null default '' check (char_length(company) <= 120),
  title text not null default '' check (char_length(title) <= 120),
  phone text not null default '' check (char_length(phone) <= 40),
  created_at timestamptz not null default now()
);
create table if not exists public.calls (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  contact_id uuid references public.contacts(id) on delete set null,
  outcome text not null check (outcome in ('no_answer','voicemail','connected','meeting_booked','not_interested')),
  duration_sec int not null default 0 check (duration_sec between 0 and 36000),
  notes text not null default '' check (char_length(notes) <= 20000),
  created_at timestamptz not null default now()
);
-- reviews, ai_usage and subscriptions are written only by the server (service role).
create table if not exists public.reviews (
  call_id uuid primary key references public.calls(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  score numeric(2,1) not null check (score between 0 and 5),
  summary text not null,
  tips jsonb not null default '[]',
  created_at timestamptz not null default now()
);
create table if not exists public.ai_usage (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null check (plan in ('starter','growth','scale')),
  status text not null,
  stripe_customer_id text,
  stripe_subscription_id text,
  updated_at timestamptz not null default now()
);

create index if not exists contacts_user_idx on public.contacts(user_id, created_at desc);
create index if not exists calls_user_idx on public.calls(user_id, created_at desc);
create index if not exists usage_user_idx on public.ai_usage(user_id, created_at);
create index if not exists subs_stripe_idx on public.subscriptions(stripe_subscription_id);

alter table public.contacts enable row level security;
alter table public.calls enable row level security;
alter table public.reviews enable row level security;
alter table public.ai_usage enable row level security;
alter table public.subscriptions enable row level security;

drop policy if exists own_contacts on public.contacts;
create policy own_contacts on public.contacts for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists own_calls on public.calls;
create policy own_calls on public.calls for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid() and (contact_id is null or exists
    (select 1 from public.contacts c where c.id = contact_id and c.user_id = auth.uid())));
drop policy if exists read_reviews on public.reviews;
create policy read_reviews on public.reviews for select to authenticated using (user_id = auth.uid());
drop policy if exists read_usage on public.ai_usage;
create policy read_usage on public.ai_usage for select to authenticated using (user_id = auth.uid());
drop policy if exists read_subscription on public.subscriptions;
create policy read_subscription on public.subscriptions for select to authenticated using (user_id = auth.uid());

revoke all on public.contacts, public.calls, public.reviews, public.ai_usage, public.subscriptions from anon, authenticated;
grant select, insert, update, delete on public.contacts, public.calls to authenticated;
grant select on public.reviews, public.ai_usage, public.subscriptions to authenticated;
grant all on public.contacts, public.calls, public.reviews, public.ai_usage, public.subscriptions to service_role;
