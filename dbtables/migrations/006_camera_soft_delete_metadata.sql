alter table cameras
  add column if not exists deleted_at timestamptz;

alter table cameras
  add column if not exists rtsp_iv text;

alter table cameras
  add column if not exists rtsp_tag text;

create table if not exists camera_metadata_versions (
  id bigserial primary key,
  camera_id bigint not null references cameras(id) on delete cascade,
  version int not null,
  metadata jsonb not null,
  created_at timestamptz not null default now(),
  unique (camera_id, version)
);

create index if not exists idx_camera_metadata_camera on camera_metadata_versions(camera_id);
