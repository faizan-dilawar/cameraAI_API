import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth.guard";

export const requirePermission = (permission: string) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    console.log("RES",res)

    const permissions = req.user?.permissions || [];
    console.log("PERMISSION",permissions)
    if (!Array.isArray(permissions) || !permissions.includes(permission)) {
      return res.status(403).json({ message: "Access denied" });
    }

    next();
  };
};
