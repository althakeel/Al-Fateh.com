begin;
create table public.blogs (
  data jsonb not null,
  id text generated always as (data->>'id') stored primary key,
  slug text generated always as (data->>'slug') stored not null unique,
  status text generated always as (data->>'status') stored not null check (status in ('draft','published'))
);
alter table public.blogs enable row level security;
revoke all on public.blogs from anon, authenticated, public;
grant select, insert, update, delete on public.blogs to service_role;
create index blogs_status_idx on public.blogs(status);
commit;
