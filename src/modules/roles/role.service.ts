import { pool } from "../../db";

export const createRole = async (data: any) => {
  const { key, name } = data;

  const result = await pool.query(
    `
    insert into roles (key, name)
    values ($1, $2)
    returning *
    `,
    [key, name]
  );

  return result.rows[0];
};

export const getRoles = async () => {
  const result = await pool.query(
    `select * from roles order by id asc`
  );
  return result.rows;
};

export const getRoleById = async (id: number) => {
  const result = await pool.query(
    `select * from roles where id = $1`,
    [id]
  );
  return result.rows[0];
};

export const updateRole = async (id: number, data: any) => {
  const { key, name } = data;

  const result = await pool.query(
    `
    update roles
    set key = $1, name = $2
    where id = $3
    returning *
    `,
    [key, name, id]
  );

  return result.rows[0];
};

export const deleteRole = async (id: number) => {
  await pool.query(`delete from roles where id = $1`, [id]);
};
