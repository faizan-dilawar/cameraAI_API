import { pool } from "../../db";

export const createConfigVersion = async (data: any) => {
  const { camera_id, version, published_by, notes } = data;

  const result = await pool.query(
    `
    insert into camera_config_versions (camera_id, version, published_by, notes)
    values ($1, $2, $3, $4)
    returning *
    `,
    [camera_id, version, published_by || null, notes || null]
  );

  return result.rows[0];
};

export const getConfigVersions = async () => {
  const result = await pool.query(
    `select * from camera_config_versions order by published_at desc`
  );
  return result.rows;
};

export const getConfigVersionById = async (id: number) => {
  const result = await pool.query(
    `select * from camera_config_versions where id = $1`,
    [id]
  );
  return result.rows[0];
};

export const updateConfigVersion = async (id: number, data: any) => {
  const { version, published_by, notes } = data;

  const result = await pool.query(
    `
    update camera_config_versions
    set version=$1,
        published_by=$2,
        notes=$3,
        published_at=now()
    where id=$4
    returning *
    `,
    [version, published_by || null, notes || null, id]
  );

  return result.rows[0];
};

export const deleteConfigVersion = async (id: number) => {
  await pool.query(
    `delete from camera_config_versions where id = $1`,
    [id]
  );
};

export const createCountLine = async (data: any) => {
  const {
    camera_id,
    config_version_id,
    name,
    direction,
    x1,
    y1,
    x2,
    y2,
    enabled,
  } = data;

  const result = await pool.query(
    `
    insert into camera_count_lines
      (camera_id, config_version_id, name, direction, x1, y1, x2, y2, enabled)
    values ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    returning *
    `,
    [
      camera_id,
      config_version_id,
      name,
      direction,
      x1,
      y1,
      x2,
      y2,
      enabled ?? true,
    ]
  );

  return result.rows[0];
};

export const getCountLines = async () => {
  const result = await pool.query(
    `select * from camera_count_lines order by created_at desc`
  );
  return result.rows;
};

export const getCountLineById = async (id: number) => {
  const result = await pool.query(
    `select * from camera_count_lines where id = $1`,
    [id]
  );
  return result.rows[0];
};

export const updateCountLine = async (id: number, data: any) => {
  const {
    name,
    direction,
    x1,
    y1,
    x2,
    y2,
    enabled,
  } = data;

  const result = await pool.query(
    `
    update camera_count_lines
    set name=$1,
        direction=$2,
        x1=$3,
        y1=$4,
        x2=$5,
        y2=$6,
        enabled=$7
    where id=$8
    returning *
    `,
    [name, direction, x1, y1, x2, y2, enabled, id]
  );

  return result.rows[0];
};

export const deleteCountLine = async (id: number) => {
  await pool.query(`delete from camera_count_lines where id=$1`, [id]);
};

export const createZone = async (data: any) => {
  const { camera_id, config_version_id, name, zone_type, polygon_norm, enabled } = data;

  const result = await pool.query(
    `
    insert into camera_zones
      (camera_id, config_version_id, name, zone_type, polygon_norm, enabled)
    values ($1, $2, $3, $4, $5::jsonb, $6)
    returning *
    `,
    [
      camera_id,
      config_version_id,
      name,
      zone_type || "customer",
      JSON.stringify(polygon_norm),
      enabled ?? true,
    ]
  );

  return result.rows[0];
};

export const getZones = async () => {
  const result = await pool.query(
    `select * from camera_zones order by created_at desc`
  );
  return result.rows;
};

export const getZoneById = async (id: number) => {
  const result = await pool.query(
    `select * from camera_zones where id = $1`,
    [id]
  );
  return result.rows[0];
};

export const updateZone = async (id: number, data: any) => {
  const { name, zone_type, polygon_norm, enabled } = data;

  const result = await pool.query(
    `
    update camera_zones
    set name=$1,
        zone_type=$2,
        polygon_norm=$3::jsonb,
        enabled=$4
    where id=$5
    returning *
    `,
    [name, zone_type, JSON.stringify(polygon_norm), enabled, id]
  );

  return result.rows[0];
};

export const deleteZone = async (id: number) => {
  await pool.query(`delete from camera_zones where id=$1`, [id]);
};

export const createAiSettings = async (data: any) => {
  const { camera_id, config_version_id, settings } = data;

  const result = await pool.query(
    `
    insert into camera_ai_settings (camera_id, config_version_id, settings)
    values ($1, $2, $3)
    returning *
    `,
    [camera_id, config_version_id, settings]
  );

  return result.rows[0];
};

export const getAiSettings = async () => {
  const result = await pool.query(
    `select * from camera_ai_settings order by created_at desc`
  );
  return result.rows;
};

export const getAiSettingsById = async (id: number) => {
  const result = await pool.query(
    `select * from camera_ai_settings where id = $1`,
    [id]
  );
  return result.rows[0];
};

export const updateAiSettings = async (id: number, data: any) => {
  const { settings } = data;

  const result = await pool.query(
    `
    update camera_ai_settings
    set settings=$1
    where id=$2
    returning *
    `,
    [settings, id]
  );

  return result.rows[0];
};

export const deleteAiSettings = async (id: number) => {
  await pool.query(`delete from camera_ai_settings where id=$1`, [id]);
};

export const getLatestConfigForCamera = async (cameraId: number) => {
  const versionResult = await pool.query(
    `
    select *
    from camera_config_versions
    where camera_id = $1
    order by version desc
    limit 1
    `,
    [cameraId]
  );

  if (versionResult.rowCount === 0) {
    return null;
  }

  const version = versionResult.rows[0];

  const [lines, zones, settings] = await Promise.all([
    pool.query(
      `
      select * from camera_count_lines
      where camera_id = $1 and config_version_id = $2
      order by id asc
      `,
      [cameraId, version.id]
    ),
    pool.query(
      `
      select * from camera_zones
      where camera_id = $1 and config_version_id = $2
      order by id asc
      `,
      [cameraId, version.id]
    ),
    pool.query(
      `
      select * from camera_ai_settings
      where camera_id = $1 and config_version_id = $2
      order by id asc
      `,
      [cameraId, version.id]
    ),
  ]);

  return {
    version,
    lines: lines.rows,
    zones: zones.rows,
    settings: settings.rows,
  };
};
