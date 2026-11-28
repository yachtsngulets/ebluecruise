-- ebluecruise.com Charter Portal schema
-- Roles:
--   staff (profiles.staff_role = 'admin' | 'broker'): full access to every charter
--   guest_leader: own charter, incl. contract, financials, confirmation date
--   yacht_rep:   own charter, only dates, yacht, guest name, broker, route, yacht-visible notes
-- Guest and yacht rep access ends at 23:59:59 Europe/Istanbul on the charter end date.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null default '',
  email       text not null,
  company     text,                       -- e.g. yacht owner / agency name
  staff_role  text check (staff_role in ('admin', 'broker')),
  created_at  timestamptz not null default now()
);

create table public.charters (
  id                uuid primary key default gen_random_uuid(),
  reference         text unique not null,            -- e.g. EBC-2026-014
  yacht_name        text not null,
  route             text not null,                   -- e.g. Bodrum → Gulf of Gökova → Bodrum
  embarkation_port  text,
  start_date        date not null,
  end_date          date not null,
  guest_name        text not null,                   -- group leader name shown to everyone
  broker_id         uuid references public.profiles (id),
  access_until      timestamptz not null,                -- set by trigger: end_date 23:59:59 Istanbul
  created_at        timestamptz not null default now(),
  check (end_date >= start_date)
);

-- Data the yacht representative must never see lives in a separate table.
create or replace function public.set_access_until() returns trigger
language plpgsql as $$
begin
  new.access_until := ((new.end_date + 1)::timestamp at time zone 'Europe/Istanbul') - interval '1 second';
  return new;
end $$;

create trigger charters_access_until before insert or update of end_date on public.charters
  for each row execute function public.set_access_until();

create table public.charter_private (
  charter_id      uuid primary key references public.charters (id) on delete cascade,
  confirmed_on    date,
  currency        text not null default 'EUR',
  total_amount    numeric(12, 2),
  deposit_amount  numeric(12, 2),
  deposit_note    text,                               -- e.g. "Paid (Bank)"
  balance_amount  numeric(12, 2),
  balance_note    text                                -- e.g. "Due at check-in"
);

create table public.charter_members (
  charter_id  uuid not null references public.charters (id) on delete cascade,
  user_id     uuid not null references public.profiles (id) on delete cascade,
  role        text not null check (role in ('guest_leader', 'yacht_rep')),
  label       text,                                   -- e.g. "Capt. Luka"
  invited_at  timestamptz not null default now(),
  primary key (charter_id, user_id)
);

create table public.charter_documents (
  id            uuid primary key default gen_random_uuid(),
  charter_id    uuid not null references public.charters (id) on delete cascade,
  kind          text not null default 'contract' check (kind in ('contract', 'invoice', 'other')),
  title         text not null,
  storage_path  text not null,                        -- contracts/<charter_id>/<file>.pdf
  uploaded_by   uuid references public.profiles (id),
  created_at    timestamptz not null default now()
);

create table public.messages (
  id               uuid primary key default gen_random_uuid(),
  charter_id       uuid not null references public.charters (id) on delete cascade,
  author_id        uuid not null references public.profiles (id),
  body             text not null check (length(body) between 1 and 5000),
  attachment_path  text,                              -- chat/<charter_id>/<file>
  created_at       timestamptz not null default now()
);
create index messages_charter_created_idx on public.messages (charter_id, created_at);

create table public.notes (
  id                 uuid primary key default gen_random_uuid(),
  charter_id         uuid not null references public.charters (id) on delete cascade,
  category           text not null,                   -- e.g. FLIGHT & TRANSFER, DIETARY & ALLERGIES
  body               text not null,
  visible_to_yacht   boolean not null default true,
  source_message_id  uuid references public.messages (id) on delete set null,
  created_by         uuid references public.profiles (id),
  created_at         timestamptz not null default now()
);

create table public.preference_forms (
  charter_id    uuid primary key references public.charters (id) on delete cascade,
  data          jsonb not null default '{}'::jsonb,   -- passports, diet, allergies, flights
  completed_at  timestamptz,
  updated_at    timestamptz not null default now()
);

-- Public "Get A Quote" requests from the marketing site.
create table public.quote_requests (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  phone       text,
  guests      int,
  date_from   date,
  date_to     date,
  interest    text,          -- prefilled yacht / route / cabin tour
  message     text,
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Helper functions (security definer so policies don't recurse)
-- ---------------------------------------------------------------------------

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and staff_role is not null);
$$;

-- Returns the caller's role on a charter if their access is still active, else null.
create or replace function public.active_member_role(cid uuid) returns text
language sql stable security definer set search_path = public as $$
  select m.role
  from charter_members m
  join charters c on c.id = m.charter_id
  where m.charter_id = cid and m.user_id = auth.uid() and now() <= c.access_until;
$$;

create or replace function public.can_view_charter(cid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_staff() or public.active_member_role(cid) is not null;
$$;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.profiles          enable row level security;
alter table public.charters          enable row level security;
alter table public.charter_private   enable row level security;
alter table public.charter_members   enable row level security;
alter table public.charter_documents enable row level security;
alter table public.messages          enable row level security;
alter table public.notes             enable row level security;
alter table public.preference_forms  enable row level security;
alter table public.quote_requests    enable row level security;

-- profiles: yourself, staff, and people who share an active charter with you
create policy profiles_select on public.profiles for select using (
  id = auth.uid() or public.is_staff() or exists (
    select 1 from charter_members mine
    join charter_members theirs on theirs.charter_id = mine.charter_id
    where mine.user_id = auth.uid() and theirs.user_id = profiles.id
      and public.active_member_role(mine.charter_id) is not null
  ) or exists (
    select 1 from charters c where c.broker_id = profiles.id and public.can_view_charter(c.id)
  )
);
create policy profiles_staff_write on public.profiles for all using (public.is_staff()) with check (public.is_staff());

-- charters
create policy charters_select on public.charters for select using (public.can_view_charter(id));
create policy charters_staff_write on public.charters for all using (public.is_staff()) with check (public.is_staff());

-- private data: staff and the group leader only
create policy private_select on public.charter_private for select using (
  public.is_staff() or public.active_member_role(charter_id) = 'guest_leader'
);
create policy private_staff_write on public.charter_private for all using (public.is_staff()) with check (public.is_staff());

-- members
create policy members_select on public.charter_members for select using (public.can_view_charter(charter_id));
create policy members_staff_write on public.charter_members for all using (public.is_staff()) with check (public.is_staff());

-- documents: staff and the group leader only
create policy documents_select on public.charter_documents for select using (
  public.is_staff() or public.active_member_role(charter_id) = 'guest_leader'
);
create policy documents_staff_write on public.charter_documents for all using (public.is_staff()) with check (public.is_staff());

-- messages: everyone on the charter can read and post while access is active
create policy messages_select on public.messages for select using (public.can_view_charter(charter_id));
create policy messages_insert on public.messages for insert with check (
  author_id = auth.uid() and public.can_view_charter(charter_id)
);
create policy messages_staff_delete on public.messages for delete using (public.is_staff());

-- notes: staff write; guest sees all; yacht rep sees yacht-visible notes
create policy notes_select on public.notes for select using (
  public.is_staff()
  or public.active_member_role(charter_id) = 'guest_leader'
  or (public.active_member_role(charter_id) = 'yacht_rep' and visible_to_yacht)
);
create policy notes_staff_write on public.notes for all using (public.is_staff()) with check (public.is_staff());

-- preference form: staff and group leader read/write
create policy prefs_select on public.preference_forms for select using (
  public.is_staff() or public.active_member_role(charter_id) = 'guest_leader'
);
create policy prefs_guest_write on public.preference_forms for all using (
  public.is_staff() or public.active_member_role(charter_id) = 'guest_leader'
) with check (
  public.is_staff() or public.active_member_role(charter_id) = 'guest_leader'
);

-- quote requests: inserted server-side with the service key; staff can read
create policy quotes_staff_select on public.quote_requests for select using (public.is_staff());

-- ---------------------------------------------------------------------------
-- Realtime chat
-- ---------------------------------------------------------------------------
alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.notes;

-- ---------------------------------------------------------------------------
-- Storage: private buckets, path = <bucket>/<charter_id>/<file>
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public) values ('contracts', 'contracts', false)
  on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('chat', 'chat', false)
  on conflict (id) do nothing;

create policy contracts_read on storage.objects for select using (
  bucket_id = 'contracts' and (
    public.is_staff()
    or public.active_member_role(((storage.foldername(name))[1])::uuid) = 'guest_leader'
  )
);
create policy contracts_staff_write on storage.objects for insert with check (
  bucket_id = 'contracts' and public.is_staff()
);

create policy chat_read on storage.objects for select using (
  bucket_id = 'chat' and public.can_view_charter(((storage.foldername(name))[1])::uuid)
);
create policy chat_write on storage.objects for insert with check (
  bucket_id = 'chat' and public.can_view_charter(((storage.foldername(name))[1])::uuid)
);
