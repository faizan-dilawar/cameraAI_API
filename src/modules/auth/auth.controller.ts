import { Request, Response } from "express";
import {
  loginService,
  
  
} from "./auth.service";
import { pool } from "../../db";
import { signToken } from "../../common/utils/jwt";
import jwt from "jsonwebtoken";

export const login = async (req: Request, res: Response) => {
  try {
    const result = await loginService(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(401).json({ message: error.message });
  }
};

export const refreshToken = async (req: Request, res: Response) => {
  const refreshToken = req.headers["x-refresh-token"] as string;
  console.log("refreshToken",refreshToken)

  if (!refreshToken) {
    return res.status(401).json({ message: "Refresh token missing" });
  }

  try {
    // ✅ VERIFY using refresh secret ONLY
    const decoded: any = jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET!
    );
    const userId = decoded.userId;

    // ✅ MATCH token value in DB
    const dbToken = await pool.query(
      `
      select * from refresh_tokens
      where user_id = $1
        and token = $2
        and is_revoked = false
        and expires_at > now()
      `,
      [userId, refreshToken]
    );
console.log("dbToken",dbToken)
    if (dbToken.rowCount === 0) {
      return res.status(401).json({ message: "Invalid refresh token" });
    }

    // ✅ ISSUE NEW ACCESS TOKEN
    const newAccessToken = signToken({ userId });

    return res.json({ accessToken: newAccessToken });

  } catch (err) {
    return res.status(401).json({ message: "Invalid refresh token" });
  }
};


export const logout = async (req: any, res: Response) => {
  if (!req.user?.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  await pool.query(
    `
    update refresh_tokens
    set is_revoked = true
    where user_id = $1
    `,
    [req.user.userId]
  );

  res.json({ message: "Logged out successfully" });
};

