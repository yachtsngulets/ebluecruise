create table public.newsletter_subscribers (
  email       text primary key,
  source      text,
  created_at  timestamptz not null default now()
);
alter table public.newsletter_subscribers enable row level security;
-- Inserted server-side with the service role key; staff can read the list.
create policy newsletter_staff_select on public.newsletter_subscribers for select using (public.is_staff());
