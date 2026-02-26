import { pool } from "../../db";
import { encryptRtspUrl } from "../../common/utils/crypto";

export const createCamera = async (data: any) => {
  const {
    branch_id,
    edge_device_id,
    name,
    camera_uid,
    rtsp_url,
    rtsp_url_enc,
    rtsp_iv,
    rtsp_tag,
    type,
    status,
    last_seen_at,
    snapshot_url,
    metadata,
  } = data;

  let encrypted = {
    ciphertext: rtsp_url_enc,
    iv: rtsp_iv,
    tag: rtsp_tag,
  };

  if (rtsp_url) {
    encrypted = encryptRtspUrl(rtsp_url);
  }

  if (!encrypted.ciphertext || !encrypted.iv || !encrypted.tag) {
    throw new Error("Missing RTSP URL for encryption");
  }

  const client = await pool.connect();

  try {
    await client.query("begin");

    const result = await client.query(
      `
      insert into cameras
        (branch_id, edge_device_id, name, camera_uid, rtsp_url_enc, rtsp_iv, rtsp_tag, type, status, last_seen_at, snapshot_url)
      values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      returning *
      `,
      [
        branch_id,
        edge_device_id ?? null,
        name,
        camera_uid ?? null,
        encrypted.ciphertext,
        encrypted.iv,
        encrypted.tag,
        type,
        status || "offline",
        last_seen_at || null,
        snapshot_url || null,
      ]
    );

    const camera = result.rows[0];

    if (metadata !== undefined) {
      await client.query(
        `
        insert into camera_metadata_versions (camera_id, version, metadata)
        values ($1, $2, $3)
        `,
        [camera.id, 1, metadata]
      );
    }

    await client.query("commit");
    return camera;
  } catch (error) {
    await client.query("rollback");
    throw error;
  } finally {
    client.release();
  }
};

export const getCameras = async () => {
  const result = await pool.query(
    `
    select 
      c.*,
      mv.metadata,
      mv.version as metadata_version
    from cameras c
    left join lateral (
      select metadata, version
      from camera_metadata_versions
      where camera_id = c.id
      order by version desc
      limit 1
    ) mv on true
    where c.deleted_at is null
    order by c.created_at desc
    `
  );
  return result.rows;
};

export const getCameraById = async (id: number) => {
  const result = await pool.query(
    `
    select 
      c.*,
      mv.metadata,
      mv.version as metadata_version
    from cameras c
    left join lateral (
      select metadata, version
      from camera_metadata_versions
      where camera_id = c.id
      order by version desc
      limit 1
    ) mv on true
    where c.id = $1 and c.deleted_at is null
    `,
    [id]
  );
  return result.rows[0];
};

export const updateCamera = async (id: number, data: any) => {
  const {
    branch_id,
    edge_device_id,
    name,
    camera_uid,
    rtsp_url,
    rtsp_url_enc,
    rtsp_iv,
    rtsp_tag,
    type,
    status,
    last_seen_at,
    snapshot_url,
    metadata,
  } = data;

  const client = await pool.connect();

  try {
    await client.query("begin");

    const existingResult = await client.query(
      `select * from cameras where id = $1 and deleted_at is null`,
      [id]
    );

    if (existingResult.rowCount === 0) {
      await client.query("rollback");
      return null;
    }

    const existing = existingResult.rows[0];

    let encrypted = {
      ciphertext: existing.rtsp_url_enc,
      iv: existing.rtsp_iv,
      tag: existing.rtsp_tag,
    };

    if (rtsp_url) {
      encrypted = encryptRtspUrl(rtsp_url);
    } else if (rtsp_url_enc && rtsp_iv && rtsp_tag) {
      encrypted = {
        ciphertext: rtsp_url_enc,
        iv: rtsp_iv,
        tag: rtsp_tag,
      };
    }

    const result = await client.query(
      `
      update cameras
      set branch_id=$1,
          edge_device_id=$2,
          name=$3,
          camera_uid=$4,
          rtsp_url_enc=$5,
          rtsp_iv=$6,
          rtsp_tag=$7,
          type=$8,
          status=$9,
          last_seen_at=$10,
          snapshot_url=$11,
          updated_at=now()
      where id=$12 and deleted_at is null
      returning *
      `,
      [
        branch_id ?? existing.branch_id,
        edge_device_id !== undefined ? edge_device_id : existing.edge_device_id,
        name ?? existing.name,
        camera_uid !== undefined ? camera_uid : existing.camera_uid,
        encrypted.ciphertext,
        encrypted.iv,
        encrypted.tag,
        type ?? existing.type,
        status ?? existing.status,
        last_seen_at !== undefined ? last_seen_at : existing.last_seen_at,
        snapshot_url !== undefined ? snapshot_url : existing.snapshot_url,
        id,
      ]
    );

    const camera = result.rows[0];

    if (metadata !== undefined) {
      const versionResult = await client.query(
        `
        select coalesce(max(version), 0) as version
        from camera_metadata_versions
        where camera_id = $1
        `,
        [id]
      );

      const nextVersion = Number(versionResult.rows[0].version) + 1;

      await client.query(
        `
        insert into camera_metadata_versions (camera_id, version, metadata)
        values ($1, $2, $3)
        `,
        [id, nextVersion, metadata]
      );
    }

    await client.query("commit");
    return camera;
  } catch (error) {
    await client.query("rollback");
    throw error;
  } finally {
    client.release();
  }
};

export const deleteCamera = async (id: number) => {
  const result = await pool.query(
    `update cameras set deleted_at = now() where id = $1 and deleted_at is null`,
    [id]
  );
  return (result.rowCount ?? 0) > 0;
};

export const hardDeleteCamera = async (id: number) => {
  const result = await pool.query(`delete from cameras where id = $1`, [id]);
  return (result.rowCount ?? 0) > 0;
};

export const getCameraMetadataHistory = async (cameraId: number) => {
  const result = await pool.query(
    `
    select id, camera_id, version, metadata, created_at
    from camera_metadata_versions
    where camera_id = $1
    order by version desc
    `,
    [cameraId]
  );
  return result.rows;
};
