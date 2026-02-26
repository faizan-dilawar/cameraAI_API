create table if not exists branches (
  id bigserial primary key,
  name varchar(120) not null,
  code varchar(50) unique,
  address text,
  timezone varchar(60) not null default 'Asia/Kolkata',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
