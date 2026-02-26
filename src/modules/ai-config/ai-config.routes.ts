import { Router } from "express";
import * as controller from "./ai-config.controller";
import { authGuard } from "../../common/guards/auth.guard";
import { requirePermission } from "../../common/guards/permission.guard";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: AIConfig
 *   description: AI configuration APIs (versions, lines, zones, settings)
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     CameraConfigVersion:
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
 *           example: 1
 *         published_by:
 *           type: integer
 *           nullable: true
 *           example: 9
 *         published_at:
 *           type: string
 *           format: date-time
 *         notes:
 *           type: string
 *           example: "Initial config"
 *     CameraConfigVersionInput:
 *       type: object
 *       required:
 *         - camera_id
 *         - version
 *       properties:
 *         camera_id:
 *           type: integer
 *           example: 16
 *         version:
 *           type: integer
 *           example: 1
 *         published_by:
 *           type: integer
 *           example: 9
 *         notes:
 *           type: string
 *           example: "Initial config"
 *     CameraCountLine:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         camera_id:
 *           type: integer
 *           example: 16
 *         config_version_id:
 *           type: integer
 *           example: 3
 *         name:
 *           type: string
 *           example: "Entry Line"
 *         direction:
 *           type: string
 *           example: in
 *         x1:
 *           type: number
 *           example: 0.1
 *         y1:
 *           type: number
 *           example: 0.2
 *         x2:
 *           type: number
 *           example: 0.8
 *         y2:
 *           type: number
 *           example: 0.2
 *         enabled:
 *           type: boolean
 *           example: true
 *         created_at:
 *           type: string
 *           format: date-time
 *     CameraCountLineInput:
 *       type: object
 *       required:
 *         - camera_id
 *         - config_version_id
 *         - name
 *         - direction
 *         - x1
 *         - y1
 *         - x2
 *         - y2
 *       properties:
 *         camera_id:
 *           type: integer
 *           example: 16
 *         config_version_id:
 *           type: integer
 *           example: 3
 *         name:
 *           type: string
 *           example: "Entry Line"
 *         direction:
 *           type: string
 *           example: in
 *         x1:
 *           type: number
 *           example: 0.1
 *         y1:
 *           type: number
 *           example: 0.2
 *         x2:
 *           type: number
 *           example: 0.8
 *         y2:
 *           type: number
 *           example: 0.2
 *         enabled:
 *           type: boolean
 *           example: true
 *     CameraZone:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         camera_id:
 *           type: integer
 *           example: 16
 *         config_version_id:
 *           type: integer
 *           example: 3
 *         name:
 *           type: string
 *           example: "Counter"
 *         zone_type:
 *           type: string
 *           example: customer
 *         polygon_norm:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               x:
 *                 type: number
 *               y:
 *                 type: number
 *           example:
 *             - x: 0.1
 *               y: 0.2
 *             - x: 0.8
 *               y: 0.2
 *             - x: 0.8
 *               y: 0.6
 *         enabled:
 *           type: boolean
 *           example: true
 *         created_at:
 *           type: string
 *           format: date-time
 *     CameraZoneInput:
 *       type: object
 *       required:
 *         - camera_id
 *         - config_version_id
 *         - name
 *         - polygon_norm
 *       properties:
 *         camera_id:
 *           type: integer
 *           example: 16
 *         config_version_id:
 *           type: integer
 *           example: 3
 *         name:
 *           type: string
 *           example: "Counter"
 *         zone_type:
 *           type: string
 *           example: customer
 *         polygon_norm:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               x:
 *                 type: number
 *               y:
 *                 type: number
 *         enabled:
 *           type: boolean
 *           example: true
 *     CameraAiSettings:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         camera_id:
 *           type: integer
 *           example: 16
 *         config_version_id:
 *           type: integer
 *           example: 3
 *         settings:
 *           type: object
 *           example:
 *             fps: 10
 *             confidence: 0.7
 *             idle_timeout: 30
 *         created_at:
 *           type: string
 *           format: date-time
 *     CameraAiSettingsInput:
 *       type: object
 *       required:
 *         - camera_id
 *         - config_version_id
 *         - settings
 *       properties:
 *         camera_id:
 *           type: integer
 *           example: 16
 *         config_version_id:
 *           type: integer
 *           example: 3
 *         settings:
 *           type: object
 *           example:
 *             fps: 10
 *             confidence: 0.7
 *             idle_timeout: 30
 */

router.use(authGuard);

/**
 * @swagger
 * /ai-config/versions:
 *   post:
 *     summary: Create config version
 *     description: Requires permission `ai_config:write`.
 *     tags: [AIConfig]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CameraConfigVersionInput"
 *     responses:
 *       201:
 *         description: Config version created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Config version created successfully
 *                 data:
 *                   $ref: "#/components/schemas/CameraConfigVersion"
 */
router.post(
  "/versions",
  requirePermission("ai_config:write"),
  controller.createConfigVersion
);

/**
 * @swagger
 * /ai-config/versions:
 *   get:
 *     summary: Get all config versions
 *     description: Requires permission `ai_config:read`.
 *     tags: [AIConfig]
 *     responses:
 *       200:
 *         description: Config versions fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Config versions fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/CameraConfigVersion"
 */
router.get(
  "/versions",
  requirePermission("ai_config:read"),
  controller.getConfigVersions
);

/**
 * @swagger
 * /ai-config/versions/{id}:
 *   get:
 *     summary: Get config version by ID
 *     description: Requires permission `ai_config:read`.
 *     tags: [AIConfig]
 *     responses:
 *       200:
 *         description: Config version fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Config version fetched successfully
 *                 data:
 *                   $ref: "#/components/schemas/CameraConfigVersion"
 *       404:
 *         description: Config version not found
 */
router.get(
  "/versions/:id",
  requirePermission("ai_config:read"),
  controller.getConfigVersionById
);

/**
 * @swagger
 * /ai-config/versions/{id}:
 *   put:
 *     summary: Update config version
 *     description: Requires permission `ai_config:write`.
 *     tags: [AIConfig]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CameraConfigVersionInput"
 *     responses:
 *       200:
 *         description: Config version updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Config version updated successfully
 *                 data:
 *                   $ref: "#/components/schemas/CameraConfigVersion"
 */
router.put(
  "/versions/:id",
  requirePermission("ai_config:write"),
  controller.updateConfigVersion
);

/**
 * @swagger
 * /ai-config/versions/{id}:
 *   delete:
 *     summary: Delete config version
 *     description: Requires permission `ai_config:write`.
 *     tags: [AIConfig]
 *     responses:
 *       200:
 *         description: Config version deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Config version deleted successfully
 */
router.delete(
  "/versions/:id",
  requirePermission("ai_config:write"),
  controller.deleteConfigVersion
);

/**
 * @swagger
 * /ai-config/lines:
 *   post:
 *     summary: Create count line
 *     description: Requires permission `ai_config:write`.
 *     tags: [AIConfig]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CameraCountLineInput"
 *     responses:
 *       201:
 *         description: Count line created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Count line created successfully
 *                 data:
 *                   $ref: "#/components/schemas/CameraCountLine"
 */
router.post(
  "/lines",
  requirePermission("ai_config:write"),
  controller.createCountLine
);

/**
 * @swagger
 * /ai-config/lines:
 *   get:
 *     summary: Get all count lines
 *     description: Requires permission `ai_config:read`.
 *     tags: [AIConfig]
 *     responses:
 *       200:
 *         description: Count lines fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Count lines fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/CameraCountLine"
 */
router.get(
  "/lines",
  requirePermission("ai_config:read"),
  controller.getCountLines
);

/**
 * @swagger
 * /ai-config/lines/{id}:
 *   get:
 *     summary: Get count line by ID
 *     description: Requires permission `ai_config:read`.
 *     tags: [AIConfig]
 *     responses:
 *       200:
 *         description: Count line fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Count line fetched successfully
 *                 data:
 *                   $ref: "#/components/schemas/CameraCountLine"
 *       404:
 *         description: Count line not found
 */
router.get(
  "/lines/:id",
  requirePermission("ai_config:read"),
  controller.getCountLineById
);

/**
 * @swagger
 * /ai-config/lines/{id}:
 *   put:
 *     summary: Update count line
 *     description: Requires permission `ai_config:write`.
 *     tags: [AIConfig]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CameraCountLineInput"
 *     responses:
 *       200:
 *         description: Count line updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Count line updated successfully
 *                 data:
 *                   $ref: "#/components/schemas/CameraCountLine"
 */
router.put(
  "/lines/:id",
  requirePermission("ai_config:write"),
  controller.updateCountLine
);

/**
 * @swagger
 * /ai-config/lines/{id}:
 *   delete:
 *     summary: Delete count line
 *     description: Requires permission `ai_config:write`.
 *     tags: [AIConfig]
 *     responses:
 *       200:
 *         description: Count line deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Count line deleted successfully
 */
router.delete(
  "/lines/:id",
  requirePermission("ai_config:write"),
  controller.deleteCountLine
);

/**
 * @swagger
 * /ai-config/zones:
 *   post:
 *     summary: Create zone
 *     description: Requires permission `ai_config:write`.
 *     tags: [AIConfig]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CameraZoneInput"
 *     responses:
 *       201:
 *         description: Zone created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Zone created successfully
 *                 data:
 *                   $ref: "#/components/schemas/CameraZone"
 */
router.post(
  "/zones",
  requirePermission("ai_config:write"),
  controller.createZone
);

/**
 * @swagger
 * /ai-config/zones:
 *   get:
 *     summary: Get all zones
 *     description: Requires permission `ai_config:read`.
 *     tags: [AIConfig]
 *     responses:
 *       200:
 *         description: Zones fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Zones fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/CameraZone"
 */
router.get(
  "/zones",
  requirePermission("ai_config:read"),
  controller.getZones
);

/**
 * @swagger
 * /ai-config/zones/{id}:
 *   get:
 *     summary: Get zone by ID
 *     description: Requires permission `ai_config:read`.
 *     tags: [AIConfig]
 *     responses:
 *       200:
 *         description: Zone fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Zone fetched successfully
 *                 data:
 *                   $ref: "#/components/schemas/CameraZone"
 *       404:
 *         description: Zone not found
 */
router.get(
  "/zones/:id",
  requirePermission("ai_config:read"),
  controller.getZoneById
);

/**
 * @swagger
 * /ai-config/zones/{id}:
 *   put:
 *     summary: Update zone
 *     description: Requires permission `ai_config:write`.
 *     tags: [AIConfig]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CameraZoneInput"
 *     responses:
 *       200:
 *         description: Zone updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Zone updated successfully
 *                 data:
 *                   $ref: "#/components/schemas/CameraZone"
 */
router.put(
  "/zones/:id",
  requirePermission("ai_config:write"),
  controller.updateZone
);

/**
 * @swagger
 * /ai-config/zones/{id}:
 *   delete:
 *     summary: Delete zone
 *     description: Requires permission `ai_config:write`.
 *     tags: [AIConfig]
 *     responses:
 *       200:
 *         description: Zone deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Zone deleted successfully
 */
router.delete(
  "/zones/:id",
  requirePermission("ai_config:write"),
  controller.deleteZone
);

/**
 * @swagger
 * /ai-config/settings:
 *   post:
 *     summary: Create AI settings
 *     description: Requires permission `ai_config:write`.
 *     tags: [AIConfig]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CameraAiSettingsInput"
 *     responses:
 *       201:
 *         description: AI settings created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: AI settings created successfully
 *                 data:
 *                   $ref: "#/components/schemas/CameraAiSettings"
 */
router.post(
  "/settings",
  requirePermission("ai_config:write"),
  controller.createAiSettings
);

/**
 * @swagger
 * /ai-config/settings:
 *   get:
 *     summary: Get all AI settings
 *     description: Requires permission `ai_config:read`.
 *     tags: [AIConfig]
 *     responses:
 *       200:
 *         description: AI settings fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: AI settings fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/CameraAiSettings"
 */
router.get(
  "/settings",
  requirePermission("ai_config:read"),
  controller.getAiSettings
);

/**
 * @swagger
 * /ai-config/settings/{id}:
 *   get:
 *     summary: Get AI settings by ID
 *     description: Requires permission `ai_config:read`.
 *     tags: [AIConfig]
 *     responses:
 *       200:
 *         description: AI settings fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: AI settings fetched successfully
 *                 data:
 *                   $ref: "#/components/schemas/CameraAiSettings"
 *       404:
 *         description: AI settings not found
 */
router.get(
  "/settings/:id",
  requirePermission("ai_config:read"),
  controller.getAiSettingsById
);

/**
 * @swagger
 * /ai-config/settings/{id}:
 *   put:
 *     summary: Update AI settings
 *     description: Requires permission `ai_config:write`.
 *     tags: [AIConfig]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CameraAiSettingsInput"
 *     responses:
 *       200:
 *         description: AI settings updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: AI settings updated successfully
 *                 data:
 *                   $ref: "#/components/schemas/CameraAiSettings"
 */
router.put(
  "/settings/:id",
  requirePermission("ai_config:write"),
  controller.updateAiSettings
);

/**
 * @swagger
 * /ai-config/settings/{id}:
 *   delete:
 *     summary: Delete AI settings
 *     description: Requires permission `ai_config:write`.
 *     tags: [AIConfig]
 *     responses:
 *       200:
 *         description: AI settings deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: AI settings deleted successfully
 */
router.delete(
  "/settings/:id",
  requirePermission("ai_config:write"),
  controller.deleteAiSettings
);

/**
 * @swagger
 * /ai-config/cameras/{cameraId}/latest:
 *   get:
 *     summary: Get latest config for a camera
 *     description: Requires permission `ai_config:read`.
 *     tags: [AIConfig]
 *     parameters:
 *       - in: path
 *         name: cameraId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Latest config fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Latest config fetched successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     version:
 *                       $ref: "#/components/schemas/CameraConfigVersion"
 *                     lines:
 *                       type: array
 *                       items:
 *                         $ref: "#/components/schemas/CameraCountLine"
 *                     zones:
 *                       type: array
 *                       items:
 *                         $ref: "#/components/schemas/CameraZone"
 *                     settings:
 *                       type: array
 *                       items:
 *                         $ref: "#/components/schemas/CameraAiSettings"
 *       404:
 *         description: No config found
 */
router.get(
  "/cameras/:cameraId/latest",
  requirePermission("ai_config:read"),
  controller.getLatestConfigForCamera
);

export default router;
