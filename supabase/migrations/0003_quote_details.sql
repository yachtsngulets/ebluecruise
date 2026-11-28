-- Extra fields captured by the Get A Quote form
alter table public.quote_requests
  add column if not exists destination text,
  add column if not exists boat_type   text,
  add column if not exists budget      text,
  add column if not exists flexible    boolean not null default false,
  add column if not exists source_page text;

