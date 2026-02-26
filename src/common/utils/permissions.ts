import { pool } from "../../db";
import { PERMISSIONS } from "../constants/permissions";

export const syncPermissions = async () => {
  const client = await pool.connect();

  try {
    await client.query("begin");

    for (const key of Object.values(PERMISSIONS)) {
      await client.query(
        `
        insert into permissions (key)
        values ($1)
        on conflict (key) do nothing
        `,
        [key]
      );
    }

    await client.query("commit");
  } catch (error) {
    await client.query("rollback");
    throw error;
  } finally {
    client.release();
  }
};

export const getPermissionsForRoles = async (roles: string[]) => {
  if (roles.length === 0) {
    return [] as string[];
  }

  const result = await pool.query(
    `
    select distinct p.key
    from roles r
    join role_permissions rp on rp.role_id = r.id
    join permissions p on p.id = rp.permission_id
    where r.key = any($1)
    `,
    [roles]
  );

  return result.rows.map((row) => row.key as string);
};
