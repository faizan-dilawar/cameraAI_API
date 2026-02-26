import { pool } from "../../db";

export const createEdgeDevice = async (data: any) => {
  const {
    branch_id,
    device_uid,
    name,
    model,
    ip_address,
    status,
    last_heartbeat_at,
    software_version,
  } = data;

  const result = await pool.query(
    `
    insert into edge_devices
      (branch_id, device_uid, name, model, ip_address, status, last_heartbeat_at, software_version)
    values ($1, $2, $3, $4, $5, $6, $7, $8)
    returning *
    `,
    [
      branch_id,
      device_uid,
      name,
      model,
      ip_address,
      status || "offline",
      last_heartbeat_at || null,
      software_version,
    ]
  );

  return result.rows[0];
};

export const getEdgeDevices = async () => {
  const result = await pool.query(
    `select * from edge_devices order by created_at desc`
  );
  return result.rows;
};

export const getEdgeDeviceById = async (id: number) => {
  const result = await pool.query(
    `select * from edge_devices where id = $1`,
    [id]
  );
  return result.rows[0];
};

export const updateEdgeDevice = async (id: number, data: any) => {
  const {
    branch_id,
    device_uid,
    name,
    model,
    ip_address,
    status,
    last_heartbeat_at,
    software_version,
  } = data;

  const result = await pool.query(
    `
    update edge_devices
    set branch_id=$1,
        device_uid=$2,
        name=$3,
        model=$4,
        ip_address=$5,
        status=$6,
        last_heartbeat_at=$7,
        software_version=$8,
        updated_at=now()
    where id=$9
    returning *
    `,
    [
      branch_id,
      device_uid,
      name,
      model,
      ip_address,
      status,
      last_heartbeat_at || null,
      software_version,
      id,
    ]
  );

  return result.rows[0];
};

export const deleteEdgeDevice = async (id: number) => {
  await pool.query(`delete from edge_devices where id=$1`, [id]);
};
