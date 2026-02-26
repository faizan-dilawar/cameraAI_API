import { pool } from "../../db";
import bcrypt from "bcrypt";
export const createUserService = async (body: any) => {
  const { name, email, password, branch_id, roles } = body;

  const passwordHash = await bcrypt.hash(password, 10);
  const client = await pool.connect();

  try {
    await client.query("begin");

    const userRes = await client.query(
      `insert into users (name, email, password_hash, branch_id)
       values ($1,$2,$3,$4)
       returning id,email,name`,
      [name, email, passwordHash, branch_id]
    );

    const userId = userRes.rows[0].id;

    // 🔥 get role ids from keys
    const roleRes = await client.query(
      `select id from roles where key = ANY($1)`,
      [roles]
    );

    for (const row of roleRes.rows) {
      await client.query(
        `insert into user_roles (user_id, role_id)
         values ($1,$2)`,
        [userId, row.id]
      );
    }

    await client.query("commit");
    return userRes.rows[0];
  } catch (e) {
    await client.query("rollback");
    throw e;
  } finally {
    client.release();
  }
};
export const updateUserRoles = async (
  userId: number,
  newRoles: string[],
  adminUserId: number
) => {

  // 1️⃣ Get old roles
  const oldRolesResult = await pool.query(
    `
    select r.key
    from user_roles ur
    join roles r on r.id = ur.role_id
    where ur.user_id = $1
    `,
    [userId]
  );

  const oldRoles = oldRolesResult.rows.map(r => r.key);

  // 2️⃣ Remove old roles
  await pool.query(`delete from user_roles where user_id = $1`, [userId]);

  // 3️⃣ Insert new roles
  for (const role of newRoles) {
    const roleId = await pool.query(
      `select id from roles where key = $1`,
      [role]
    );
    await pool.query(
      `insert into user_roles (user_id, role_id) values ($1, $2)`,
      [userId, roleId.rows[0].id]
    );
  }

  // 4️⃣ AUDIT LOG (THIS IS STEP 5 ⭐⭐⭐)
  await pool.query(
    `
    insert into role_audit_logs
    (user_id, old_roles, new_roles, changed_by)
    values ($1, $2, $3, $4)
    `,
    [userId, oldRoles, newRoles, adminUserId]
  );
};



export const getUsers = async () => {
  const result = await pool.query(
    `
    select id, name, email, branch_id, is_active, created_at
    from users
    order by created_at desc
    `
  );
  return result.rows;
};
