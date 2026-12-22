create table recipes (
  id bigint generated always as identity primary key,
  title text not null,
  cuisine text not null,
  cook_time integer,
  notes text default '',
  is_favorite boolean not null default false,
  created_at timestamptz default now()
);
