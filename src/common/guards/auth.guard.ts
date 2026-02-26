import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import { getPermissionsForRoles } from "../utils/permissions";

export interface AuthRequest extends Request {
  user?: any;
}

const PERMISSIONS_CACHE_TTL_MS = 60_000;
const permissionsCache = new Map<string, { perms: string[]; expiresAt: number }>();

export async function authGuard(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Missing token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token);
    req.user = decoded;

    if (req.user && Array.isArray(req.user.roles)) {
      const roles = req.user.roles as string[];
      const cacheKey = roles.slice().sort().join("|");
      const now = Date.now();
      const cached = permissionsCache.get(cacheKey);

      if (cached && cached.expiresAt > now) {
        req.user.permissions = cached.perms;
      } else {
        const perms = await getPermissionsForRoles(roles);
        permissionsCache.set(cacheKey, {
          perms,
          expiresAt: now + PERMISSIONS_CACHE_TTL_MS,
        });
        req.user.permissions = perms;
      }
    }

    next();
  } catch (err) {
  console.error("JWT error:", err);
  return res.status(401).json({ message: "Invalid or expired token" });
}

}
