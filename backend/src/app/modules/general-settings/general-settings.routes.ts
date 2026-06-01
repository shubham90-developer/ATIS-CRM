import express from 'express';
import { auth } from '../../middlewares/authMiddleware';
import {
  getGeneralSettings,
  updateGeneralSettings,
} from './general-settings.controller';
import { upload } from '../../config/cloudinary';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: General Settings
 *     description: Site-wide general settings (logo + admin username/password)
 */

/**
 * @swagger
 * /v1/api/general-settings:
 *   get:
 *     summary: Get general settings
 *     tags: [General Settings]
 *     responses:
 *       200:
 *         description: General settings retrieved successfully
 */
router.get('/', getGeneralSettings);

/**
 * @swagger
 * /v1/api/general-settings:
 *   put:
 *     summary: Update general settings
 *     description: Admin only. Update logo, username and/or password.
 *     tags: [General Settings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               logo:
 *                 type: string
 *                 format: binary
 *                 description: Optional logo image
 *               username:
 *                 type: string
 *                 example: "admin"
 *               changePassword:
 *                 type: string
 *                 format: password
 *               confirmPassword:
 *                 type: string
 *                 format: password
 *     responses:
 *       200:
 *         description: General settings updated successfully
 *       400:
 *         description: Validation error (e.g. password mismatch)
 */
router.put('/', auth('admin'), upload.single('logo'), updateGeneralSettings);

export const generalSettingsRouter = router;
