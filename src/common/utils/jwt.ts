import { Request, Response, NextFunction } from "express";
import jwt, { SignOptions } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET as string;
const JWT_REFRESH_SECRET =
  (process.env.REFRESH_TOKEN_SECRET as string) || JWT_SECRET;
// console.log("JWT_SECRET loaded:", Boolean(process.env.JWT_SECRET));

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET not defined");
}

export function signToken(payload: object) {
  const options: SignOptions = {
    expiresIn: "1d",
  };

  return jwt.sign(payload, JWT_SECRET, options);
}

export function signRefreshToken(payload: object) {
  const options: SignOptions = {
    expiresIn: "7d",
  };

  return jwt.sign(payload, JWT_REFRESH_SECRET, options);
}

export function verifyToken(token: string) {
  return jwt.verify(token, JWT_SECRET);
}

export function verifyRefreshToken(token: string) {
  return jwt.verify(token, JWT_REFRESH_SECRET);
}

export interface RefreshAuthRequest extends Request {
  refreshUser?: any;
}


