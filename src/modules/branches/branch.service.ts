import { pool } from "../../db";

export const createBranch = async (data: any) => {
  const { name, code, address, timezone } = data;

  const result = await pool.query(
    `
    insert into branches (name, code, address, timezone)
    values ($1, $2, $3, $4)
    returning *;
    `,
    [name, code, address, timezone || "Asia/Kolkata"]
  );

  return result.rows[0];
};

export const getBranches = async () => {
  const result = await pool.query(
    `select * from branches order by created_at desc`
  );
  return result.rows;
};

export const getBranchById = async (id: number) => {
  const result = await pool.query(
    `select * from branches where id = $1`,
    [id]
  );
  return result.rows[0];
};

export const updateBranch = async (id: number, data: any) => {
  const { name, code, address, timezone } = data;

  const result = await pool.query(
    `
    update branches
    set name=$1, code=$2, address=$3, timezone=$4, updated_at=now()
    where id=$5
    returning *;
    `,
    [name, code, address, timezone, id]
  );

  return result.rows[0];
};

export const deleteBranch = async (id: number) => {
  await pool.query(`delete from branches where id=$1`, [id]);
};
