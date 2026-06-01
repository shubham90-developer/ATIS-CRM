import express from 'express';
import {
  createProjectCredential,
  getAllProjectCredentials,
  getProjectCredentialById,
  updateProjectCredentialById,
  deleteProjectCredentialById,
} from './project-credential.controller';
import { auth } from '../../middlewares/authMiddleware';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Project Credentials
 *   description: Store project credentials / admin panel access info
 */

/**
 * @swagger
 * /v1/api/project-credentials:
 *   post:
 *     summary: Create project credential
 *     tags: [Project Credentials]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [projectName]
 *             properties:
 *               projectName: { type: string, example: "Sindh Ji Pukar" }
 *               description:
 *                 type: string
 *                 description: HTML content (URL, username, password, notes etc.)
 *                 example: "<p>🌐 Website: https://example.com</p><p>👤 admin@gmail.com</p><p>🔒 admin123</p>"
 *     responses:
 *       201:
 *         description: Credential created successfully
 */
router.post('/', auth('admin'), createProjectCredential);

/**
 * @swagger
 * /v1/api/project-credentials:
 *   get:
 *     summary: Get all project credentials
 *     tags: [Project Credentials]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *     responses:
 *       200:
 *         description: List of credentials
 */
router.get('/', auth('admin'), getAllProjectCredentials);

/**
 * @swagger
 * /v1/api/project-credentials/{id}:
 *   get:
 *     summary: Get a project credential by ID
 *     tags: [Project Credentials]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Credential details
 *       404:
 *         description: Credential not found
 */
router.get('/:id', auth('admin'), getProjectCredentialById);

/**
 * @swagger
 * /v1/api/project-credentials/{id}:
 *   put:
 *     summary: Update a project credential
 *     tags: [Project Credentials]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               projectName: { type: string }
 *               description: { type: string }
 *     responses:
 *       200:
 *         description: Credential updated successfully
 */
router.put('/:id', auth('admin'), updateProjectCredentialById);

/**
 * @swagger
 * /v1/api/project-credentials/{id}:
 *   delete:
 *     summary: Delete a project credential (soft delete)
 *     tags: [Project Credentials]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Credential deleted successfully
 */
router.delete('/:id', auth('admin'), deleteProjectCredentialById);

export const projectCredentialRouter = router;
