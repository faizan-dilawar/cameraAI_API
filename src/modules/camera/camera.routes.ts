import { Router } from "express";
import * as controller from "./camera.controller";
import { requireRole } from "../../common/guards/role.guard";
import { authGuard } from "../../common/guards/auth.guard";
import { requirePermission } from "../../common/guards/permission.guard";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Cameras
 *   description: Camera management APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Camera:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         branch_id:
 *           type: integer
 *           example: 1
 *         edge_device_id:
 *           type: integer
 *           nullable: true
 *           example: 2
 *         name:
 *           type: string
 *           example: Front Door
 *         camera_uid:
 *           type: string
 *           example: cam-uid-001
 *         rtsp_url_enc:
 *           type: string
 *           example: encrypted_rtsp_string
 *         rtsp_iv:
 *           type: string
 *           example: base64_iv
 *         rtsp_tag:
 *           type: string
 *           example: base64_tag
 *         type:
 *           type: string
 *           example: entry
 *         status:
 *           type: string
 *           example: online
 *         metadata:
 *           type: object
 *           example:
 *             resolution: "1920x1080"
 *             fps: 30
 *         metadata_version:
 *           type: integer
 *           example: 2
 *         last_seen_at:
 *           type: string
 *           format: date-time
 *         snapshot_url:
 *           type: string
 *           example: https://example.com/snapshots/1.jpg
 *         deleted_at:
 *           type: string
 *           format: date-time
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 *     CameraInput:
 *       type: object
 *       required:
 *         - branch_id
 *         - name
 *         - rtsp_url
 *         - type
 *       properties:
 *         branch_id:
 *           type: integer
 *           example: 1
 *         edge_device_id:
 *           type: integer
 *           nullable: true
 *           example: 2
 *         name:
 *           type: string
 *           example: Front Door
 *         camera_uid:
 *           type: string
 *           example: cam-uid-001
 *         rtsp_url:
 *           type: string
 *           example: rtsp://user:pass@192.168.1.100:554/stream1
 *         type:
 *           type: string
 *           example: entry
 *         status:
 *           type: string
 *           example: online
 *         metadata:
 *           type: object
 *           example:
 *             resolution: "1920x1080"
 *             fps: 30
 *         last_seen_at:
 *           type: string
 *           format: date-time
 *         snapshot_url:
 *           type: string
 *           example: https://example.com/snapshots/1.jpg
 *     CameraMetadataVersion:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         camera_id:
 *           type: integer
 *           example: 16
 *         version:
 *           type: integer
 *           example: 2
 *         metadata:
 *           type: object
 *           example:
 *             resolution: "1920x1080"
 *             fps: 30
 *         created_at:
 *           type: string
 *           format: date-time
 */

router.use(authGuard);

/**
 * @swagger
 * /cameras:
 *   post:
 *     summary: Create a camera
 *     description: Requires permission `camera:create`.
 *     tags: [Cameras]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CameraInput"
 *     responses:
 *       201:
 *         description: Camera created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Camera created successfully
 *                 data:
 *                   $ref: "#/components/schemas/Camera"
 *       400:
 *         description: Failed to create camera
 *       401:
 *         description: Unauthorized
 */
router.post("/", requirePermission("camera:create"), controller.create);

/**
 * @swagger
 * /cameras:
 *   get:
 *     summary: Get all cameras
 *     description: Requires permission `camera:read`.
 *     tags: [Cameras]
 *     responses:
 *       200:
 *         description: Cameras fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Cameras fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/Camera"
 *       401:
 *         description: Unauthorized
 */
router.get("/", requirePermission("camera:read"), controller.getAll);

/**
 * @swagger
 * /cameras/{id}:
 *   get:
 *     summary: Get a camera by ID
 *     description: Requires permission `camera:read`.
 *     tags: [Cameras]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Camera fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Camera fetched successfully
 *                 data:
 *                   $ref: "#/components/schemas/Camera"
 *       404:
 *         description: Camera not found
 *       401:
 *         description: Unauthorized
 */
router.get("/:id", requirePermission("camera:read"), controller.getById);

/**
 * @swagger
 * /cameras/{id}:
 *   put:
 *     summary: Update a camera
 *     description: Requires permission `camera:update`.
 *     tags: [Cameras]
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
 *             $ref: "#/components/schemas/CameraInput"
 *     responses:
 *       200:
 *         description: Camera updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Camera updated successfully
 *                 data:
 *                   $ref: "#/components/schemas/Camera"
 *       401:
 *         description: Unauthorized
 */
router.put("/:id", requirePermission("camera:update"), controller.update);

/**
 * @swagger
 * /cameras/{id}:
 *   delete:
 *     summary: Delete a camera
 *     description: Requires permission `camera:delete`.
 *     tags: [Cameras]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Camera deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Camera deleted successfully
 *       401:
 *         description: Unauthorized
 */
router.delete("/:id", requirePermission("camera:delete"), controller.remove);

/**
 * @swagger
 * /cameras/{id}/hard:
 *   delete:
 *     summary: Permanently delete a camera
 *     description: Requires permission `camera:hard_delete` and role `super_admin`.
 *     tags: [Cameras]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Camera permanently deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Camera permanently deleted successfully
 *       404:
 *         description: Camera not found
 *       403:
 *         description: Forbidden
 */
router.delete(
  "/:id/hard",
  requirePermission("camera:hard_delete"),
  requireRole("super_admin"),
  controller.hardRemove
);

/**
 * @swagger
 * /cameras/{id}/metadata:
 *   get:
 *     summary: Get camera metadata history
 *     description: Requires permission `camera:metadata:read`.
 *     tags: [Cameras]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Camera metadata history fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Camera metadata history fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/CameraMetadataVersion"
 *       400:
 *         description: Invalid camera id
 */
router.get(
  "/:id/metadata",
  requirePermission("camera:metadata:read"),
  controller.getMetadataHistory
);

export default router;
