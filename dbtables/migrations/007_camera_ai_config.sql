create table if not exists camera_config_versions (
  id                bigserial primary key,
  camera_id         bigint not null references cameras(id) on delete cascade,
  version           bigint not null,
  published_by      bigint references users(id) on delete set null,
  published_at      timestamptz not null default now(),
  notes             text,
  unique (camera_id, version)
);

create table if not exists camera_count_lines (
  id                bigserial primary key,
  camera_id         bigint not null references cameras(id) on delete cascade,
  config_version_id bigint not null references camera_config_versions(id) on delete cascade,
  name              varchar(80) not null,
  direction         varchar(10) not null,
  x1                numeric(8,4) not null,
  y1                numeric(8,4) not null,
  x2                numeric(8,4) not null,
  y2                numeric(8,4) not null,
  enabled           boolean not null default true,
  created_at        timestamptz not null default now()
);

create table if not exists camera_zones (
  id                bigserial primary key,
  camera_id         bigint not null references cameras(id) on delete cascade,
  config_version_id bigint not null references camera_config_versions(id) on delete cascade,
  name              varchar(80) not null,
  zone_type         varchar(30) not null default 'customer',
  polygon_norm      jsonb not null,
  enabled           boolean not null default true,
  created_at        timestamptz not null default now()
);

create table if not exists camera_ai_settings (
  id                bigserial primary key,
  camera_id         bigint not null references cameras(id) on delete cascade,
  config_version_id bigint not null references camera_config_versions(id) on delete cascade,
  settings          jsonb not null,
  created_at        timestamptz not null default now()
);

create index if not exists idx_zone_camera on camera_zones(camera_id);
create index if not exists idx_line_camera on camera_count_lines(camera_id);
