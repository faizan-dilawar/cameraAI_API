create table if not exists users (
  id                bigserial primary key,
  branch_id         bigint references branches(id) on delete set null,
  name              varchar(120) not null,
  email             varchar(190) unique not null,
  password_hash     text not null,
  is_active         boolean not null default true,
  last_login_at     timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
