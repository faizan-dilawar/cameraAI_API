create table if not exists edge_devices (
  id                bigserial primary key,
  branch_id         bigint not null references branches(id) on delete cascade,
  device_uid        varchar(80) unique not null,
  name              varchar(120),
  model             varchar(120),
  ip_address        inet,
  status            varchar(20) not null default 'offline',
  last_heartbeat_at timestamptz,
  software_version  varchar(40),
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create table if not exists cameras (
  id                bigserial primary key,
  branch_id         bigint not null references branches(id) on delete cascade,
  edge_device_id    bigint references edge_devices(id) on delete set null,
  name              varchar(120) not null,
  camera_uid        varchar(80) unique,
  rtsp_url_enc      text not null,
  type              varchar(30) not null,
  status            varchar(20) not null default 'offline',
  last_seen_at      timestamptz,
  snapshot_url      text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index if not exists idx_cameras_branch on cameras(branch_id);
create index if not exists idx_cameras_edge on cameras(edge_device_id);
