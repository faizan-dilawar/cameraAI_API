export const requireRole =
  (...allowedRoles: string[]) =>
  (req: any, res: any, next: any) => {

    // console.log("checking---",req.user)
    if (!req.user || !Array.isArray(req.user.roles)) {
      return res.status(403).json({ message: "Access denied" });
    }

    const hasAccess = allowedRoles.some(role =>
      req.user.roles.includes(role)
    );

    if (!hasAccess) {
      return res.status(403).json({
        message: "You have No permissions",
      });
    }

    next();
  };
