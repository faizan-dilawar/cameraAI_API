import { Router } from "express";
import * as controller from "./branch.controller";
import { authGuard } from "../../common/guards/auth.guard";
import { requirePermission } from "../../common/guards/permission.guard";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Branches
 *   description: Branch management APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Branch:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Main Office
 *         code:
 *           type: string
 *           example: HQ
 *         address:
 *           type: string
 *           example: 123 Market St, Springfield
 *         timezone:
 *           type: string
 *           example: Asia/Kolkata
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 *     BranchInput:
 *       type: object
 *       required:
 *         - name
 *         - code
 *         - address
 *       properties:
 *         name:
 *           type: string
 *           example: Main Office
 *         code:
 *           type: string
 *           example: HQ
 *         address:
 *           type: string
 *           example: 123 Market St, Springfield
 *         timezone:
 *           type: string
 *           example: Asia/Kolkata
 */

router.use(authGuard);

/**
 * @swagger
 * /branches:
 *   post:
 *     summary: Create a branch
 *     description: Requires permission `branch:create`.
 *     tags: [Branches]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/BranchInput"
 *     responses:
 *       201:
 *         description: Branch created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Branch created successfully
 *                 data:
 *                   $ref: "#/components/schemas/Branch"
 *       401:
 *         description: Unauthorized
 */
router.post("/", requirePermission("branch:create"), controller.create);

/**
 * @swagger
 * /branches:
 *   get:
 *     summary: Get all branches
 *     description: Requires permission `branch:read`.
 *     tags: [Branches]
 *     responses:
 *       200:
 *         description: Branches fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Branches fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/Branch"
 *       401:
 *         description: Unauthorized
 */
router.get("/", requirePermission("branch:read"), controller.getAll);

/**
 * @swagger
 * /branches/{id}:
 *   get:
 *     summary: Get a branch by ID
 *     description: Requires permission `branch:read`.
 *     tags: [Branches]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Branch fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Branch fetched successfully
 *                 data:
 *                   $ref: "#/components/schemas/Branch"
 *       404:
 *         description: Branch not found
 *       401:
 *         description: Unauthorized
 */
router.get("/:id", requirePermission("branch:read"), controller.getById);

/**
 * @swagger
 * /branches/{id}:
 *   put:
 *     summary: Update a branch
 *     description: Requires permission `branch:update`.
 *     tags: [Branches]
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
 *             $ref: "#/components/schemas/BranchInput"
 *     responses:
 *       200:
 *         description: Branch updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Branch updated successfully
 *                 data:
 *                   $ref: "#/components/schemas/Branch"
 *       401:
 *         description: Unauthorized
 */
router.put("/:id", requirePermission("branch:update"), controller.update);

/**
 * @swagger
 * /branches/{id}:
 *   delete:
 *     summary: Delete a branch
 *     description: Requires permission `branch:delete`.
 *     tags: [Branches]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Branch deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Branch deleted successfully
 *       401:
 *         description: Unauthorized
 */
router.delete("/:id", requirePermission("branch:delete"), controller.remove);

export default router;
