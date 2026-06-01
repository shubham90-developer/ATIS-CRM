import express from 'express';
import { getDashboardStats, getRecentActivity } from './dashboard.controller';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Aggregated stats for the admin dashboard
 */

/**
 * @swagger
 * /v1/api/dashboard/stats:
 *   get:
 *     summary: Get dashboard stat cards
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Project / task / team / collection / invoice counts and totals
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 statusCode: { type: integer }
 *                 message: { type: string }
 *                 data:
 *                   type: object
 *                   properties:
 *                     projects:
 *                       type: object
 *                       properties:
 *                         total: { type: integer }
 *                         ongoing: { type: integer }
 *                         completed: { type: integer }
 *                         cancelled: { type: integer }
 *                     tasks:
 *                       type: object
 *                       properties:
 *                         total: { type: integer }
 *                     team:
 *                       type: object
 *                       properties:
 *                         active: { type: integer }
 *                     collection:
 *                       type: object
 *                       properties:
 *                         totalAmount: { type: number }
 *                         receivedAmount: { type: number }
 *                         pendingAmount: { type: number }
 *                     invoices:
 *                       type: object
 *                       properties:
 *                         total: { type: integer }
 *                         paid: { type: integer }
 *                         pending: { type: integer }
 */
router.get('/stats', getDashboardStats);

/**
 * @swagger
 * /v1/api/dashboard/recent:
 *   get:
 *     summary: Get recent projects, tasks and upcoming events
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Recent activity data
 */
router.get('/recent', getRecentActivity);

export const dashboardRouter = router;
