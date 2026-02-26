import { Router } from "express";
import * as controller from "./edge-device.controller";
import { authGuard } from "../../common/guards/auth.guard";
import { requirePermission } from "../../common/guards/permission.guard";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: EdgeDevices
 *   description: Edge device management APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     EdgeDevice:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         branch_id:
 *           type: integer
 *           example: 1
 *         device_uid:
 *           type: string
 *           example: edge-uid-001
 *         name:
 *           type: string
 *           example: Entrance Jetson
 *         model:
 *           type: string
 *           example: Jetson Orin Nano
 *         ip_address:
 *           type: string
 *           example: 192.168.1.50
 *         status:
 *           type: string
 *           example: online
 *         last_heartbeat_at:
 *           type: string
 *           format: date-time
 *         software_version:
 *           type: string
 *           example: 1.0.3
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 *     EdgeDeviceInput:
 *       type: object
 *       required:
 *         - branch_id
 *         - device_uid
 *       properties:
 *         branch_id:
 *           type: integer
 *           example: 1
 *         device_uid:
 *           type: string
 *           example: edge-uid-001
 *         name:
 *           type: string
 *           example: Entrance Jetson
 *         model:
 *           type: string
 *           example: Jetson Orin Nano
 *         ip_address:
 *           type: string
 *           example: 192.168.1.50
 *         status:
 *           type: string
 *           example: online
 *         last_heartbeat_at:
 *           type: string
 *           format: date-time
 *         software_version:
 *           type: string
 *           example: 1.0.3
 */

router.use(authGuard);

/**
 * @swagger
 * /edge-devices:
 *   post:
 *     summary: Create an edge device
 *     description: Requires permission `edge_device:create`.
 *     tags: [EdgeDevices]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/EdgeDeviceInput"
 *     responses:
 *       201:
 *         description: Edge device created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Edge device created successfully
 *                 data:
 *                   $ref: "#/components/schemas/EdgeDevice"
 *       400:
 *         description: Failed to create edge device
 *       401:
 *         description: Unauthorized
 */
router.post("/", requirePermission("edge_device:create"), controller.create);

/**
 * @swagger
 * /edge-devices:
 *   get:
 *     summary: Get all edge devices
 *     description: Requires permission `edge_device:read`.
 *     tags: [EdgeDevices]
 *     responses:
 *       200:
 *         description: Edge devices fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Edge devices fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/EdgeDevice"
 *       401:
 *         description: Unauthorized
 */
router.get("/", requirePermission("edge_device:read"), controller.getAll);

/**
 * @swagger
 * /edge-devices/{id}:
 *   get:
 *     summary: Get an edge device by ID
 *     description: Requires permission `edge_device:read`.
 *     tags: [EdgeDevices]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Edge device fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Edge device fetched successfully
 *                 data:
 *                   $ref: "#/components/schemas/EdgeDevice"
 *       404:
 *         description: Edge device not found
 *       401:
 *         description: Unauthorized
 */
router.get("/:id", requirePermission("edge_device:read"), controller.getById);

/**
 * @swagger
 * /edge-devices/{id}:
 *   put:
 *     summary: Update an edge device
 *     description: Requires permission `edge_device:update`.
 *     tags: [EdgeDevices]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/EdgeDeviceInput"
 *     responses:
 *       200:
 *         description: Edge device updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Edge device updated successfully
 *                 data:
 *                   $ref: "#/components/schemas/EdgeDevice"
 *       401:
 *         description: Unauthorized
 */
router.put("/:id", requirePermission("edge_device:update"), controller.update);

/**
 * @swagger
 * /edge-devices/{id}:
 *   delete:
 *     summary: Delete an edge device
 *     description: Requires permission `edge_device:delete`.
 *     tags: [EdgeDevices]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Edge device deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Edge device deleted successfully
 *       401:
 *         description: Unauthorized
 */
router.delete("/:id", requirePermission("edge_device:delete"), controller.remove);

export default router;
