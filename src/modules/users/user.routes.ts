import { Router } from "express";
import * as controller from "./user.controller";
import { authGuard } from "../../common/guards/auth.guard";
import { requireRole } from "../../common/guards/role.guard";
import { requirePermission } from "../../common/guards/permission.guard";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Admin User
 *         email:
 *           type: string
 *           example: Admin@test.com
 *         branch_id:
 *           type: integer
 *           example: 1
 *         is_active:
 *           type: boolean
 *           example: true
 *         created_at:
 *           type: string
 *           format: date-time
 *     CreateUserInput:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *         - branch_id
 *         - roles
 *       properties:
 *         name:
 *           type: string
 *           example: Admin User
 *         email:
 *           type: string
 *           example: Admin@test.com
 *         password:
 *           type: string
 *           example: Admin1234
 *         branch_id:
 *           type: integer
 *           example: 1
 *         roles:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - admin
 *     UpdateUserRolesInput:
 *       type: object
 *       required:
 *         - roles
 *       properties:
 *         roles:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - admin
 *             - manager
 */

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create a user
 *     description: Requires permission `user:create`.
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CreateUserInput"
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User created successfully
 *                 data:
 *                   $ref: "#/components/schemas/User"
 *       400:
 *         description: Failed to create user
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.post(
  "/",
  authGuard,
  requirePermission("user:create"),
  controller.createUser
);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     description: Requires permission `user:read`.
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Users fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Users fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/User"
 */
router.get("/", requirePermission("user:read"), controller.getAll);

/**
 * @swagger
 * /users/{userId}/roles:
 *   put:
 *     summary: Update user roles
 *     description: Requires permission `user:update_roles`.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/UpdateUserRolesInput"
 *     responses:
 *       200:
 *         description: Roles updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Roles updated
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.put(
  "/:userId/roles",
  authGuard,
  requirePermission("user:update_roles"),
  controller.changeUserRoles
);

export default router;
