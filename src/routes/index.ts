import express from "express";
import swaggerUi from "swagger-ui-express";
import { specs } from "../swagger";

import authRoutes from "../modules/auth/auth.routes";
import orgRoutes from "../modules/org/org.routes";
import branchRoutes from "../modules/branches/branch.routes";
import userRoutes from "../modules/users/user.routes";
import roleRoutes from "../modules/roles/role.routes";
import edgeDeviceRoutes from "../modules/edge-devices/edge-device.routes";
import cameraRoutes from "../modules/camera/camera.routes";
import aiConfigRoutes from "../modules/ai-config/ai-config.routes";

const router = express.Router();

// swagger
router.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

// feature routes
router.use("/auth", authRoutes);
router.use("/org", orgRoutes);
router.use("/branches", branchRoutes);
router.use("/users", userRoutes);
router.use("/roles", roleRoutes);
router.use("/edge-devices", edgeDeviceRoutes);
router.use("/cameras", cameraRoutes);
router.use("/ai-config", aiConfigRoutes);

export default router;
