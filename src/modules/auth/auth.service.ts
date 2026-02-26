import { pool } from "../../db";
import bcrypt from "bcrypt";
import {
  signToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../../common/utils/jwt";

export const loginService = async (body: any) => {
  const { email, password } = body;

  const result = await pool.query(
  `
  select 
    u.id,
    u.email,
    u.password_hash,
    coalesce(
      array_agg(r.key) filter (where r.key is not null),
      '{}'
    ) as roles
  from users u
  left join user_roles ur on ur.user_id = u.id
  left join roles r on r.id = ur.role_id
  where u.email = $1 and u.is_active = true
  group by u.id
  `,
  [email]
);


  if (result.rowCount === 0) {
    throw new Error("Invalid email or password");
  }

  const user = result.rows[0];
  // console.log("userrfrom auth", user)

  const isValid = await bcrypt.compare(password, user.password_hash);
  if (!isValid) {
    throw new Error("Invalid email or password");
  }

  const token = signToken({
    userId: user.id,
    email: user.email,
    roles: user.roles,
  });

  const refreshToken = signRefreshToken({
    userId: user.id,
  });

  await pool.query(
    `
    insert into refresh_tokens (user_id, token, expires_at)
    values ($1, $2, now() + interval '7 days')
    `,
    [user.id, refreshToken]
  );

  return {
    accessToken: token,
    refreshToken,
    user: {
      id: user.id,
      email: user.email,
      roles: user.roles,
    },
  };
};


