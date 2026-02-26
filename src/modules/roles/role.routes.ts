import { Router } from "express";
import * as controller from "./role.controller";
import { authGuard } from "../../common/guards/auth.guard";
import { requirePermission } from "../../common/guards/permission.guard";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Roles
 *   description: Role management APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Role:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         key:
 *           type: string
 *           example: super_admin
 *         name:
 *           type: string
 *           example: Super Admin
 *     RoleInput:
 *       type: object
 *       required:
 *         - key
 *         - name
 *       properties:
 *         key:
 *           type: string
 *           example: manager
 *         name:
 *           type: string
 *           example: Manager
 */

router.use(authGuard);

/**
 * @swagger
 * /roles:
 *   post:
 *     summary: Create a role
 *     description: Requires permission `role:create`.
 *     tags: [Roles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/RoleInput"
 *     responses:
 *       201:
 *         description: Role created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Role created successfully
 *                 data:
 *                   $ref: "#/components/schemas/Role"
 *       400:
 *         description: Failed to create role
 *       401:
 *         description: Unauthorized
 */
router.post("/", requirePermission("role:create"), controller.create);

/**
 * @swagger
 * /roles:
 *   get:
 *     summary: Get all roles
 *     description: Requires permission `role:read`.
 *     tags: [Roles]
 *     responses:
 *       200:
 *         description: Roles fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Roles fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/Role"
 *       401:
 *         description: Unauthorized
 */
router.get("/", requirePermission("role:read"), controller.getAll);

/**
 * @swagger
 * /roles/{id}:
 *   get:
 *     summary: Get a role by ID
 *     description: Requires permission `role:read`.
 *     tags: [Roles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Role fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Role fetched successfully
 *                 data:
 *                   $ref: "#/components/schemas/Role"
 *       404:
 *         description: Role not found
 *       401:
 *         description: Unauthorized
 */
router.get("/:id", requirePermission("role:read"), controller.getById);

/**
 * @swagger
 * /roles/{id}:
 *   put:
 *     summary: Update a role
 *     description: Requires permission `role:update`.
 *     tags: [Roles]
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
 *             $ref: "#/components/schemas/RoleInput"
 *     responses:
 *       200:
 *         description: Role updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Role updated successfully
 *                 data:
 *                   $ref: "#/components/schemas/Role"
 *       401:
 *         description: Unauthorized
 */
router.put("/:id", requirePermission("role:update"), controller.update);

/**
 * @swagger
 * /roles/{id}:
 *   delete:
 *     summary: Delete a role
 *     description: Requires permission `role:delete`.
 *     tags: [Roles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Role deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Role deleted successfully
 *       401:
 *         description: Unauthorized
 */
router.delete("/:id", requirePermission("role:delete"), controller.remove);

export default router;
