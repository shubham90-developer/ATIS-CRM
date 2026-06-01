import express from 'express';
import {
  createEvent,
  getAllEvents,
  getEventById,
  updateEventById,
  deleteEventById,
} from './event.controller';
import { auth } from '../../middlewares/authMiddleware';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Events
 *   description: Calendar events
 */

/**
 * @swagger
 * /v1/api/events:
 *   post:
 *     summary: Create a new calendar event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title: { type: string, example: "Team Building Retreat Meeting" }
 *               description: { type: string }
 *               category:
 *                 type: string
 *                 enum: [bg-primary, bg-secondary, bg-success, bg-info, bg-warning, bg-danger, bg-dark]
 *                 example: bg-primary
 *               start: { type: string, format: date-time }
 *               end: { type: string, format: date-time }
 *               allDay: { type: boolean, example: false }
 *     responses:
 *       201:
 *         description: Event created successfully
 */
router.post('/', auth(), createEvent);

/**
 * @swagger
 * /v1/api/events:
 *   get:
 *     summary: Get all events (filter by date range and search)
 *     tags: [Events]
 *     parameters:
 *       - in: query
 *         name: from
 *         schema: { type: string, format: date }
 *       - in: query
 *         name: to
 *         schema: { type: string, format: date }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: List of events
 */
router.get('/', getAllEvents);

/**
 * @swagger
 * /v1/api/events/{id}:
 *   get:
 *     summary: Get an event by ID
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Event details
 *       404:
 *         description: Event not found
 */
router.get('/:id', getEventById);

/**
 * @swagger
 * /v1/api/events/{id}:
 *   put:
 *     summary: Update an event by ID
 *     tags: [Events]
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
 *               title: { type: string }
 *               description: { type: string }
 *               category:
 *                 type: string
 *                 enum: [bg-primary, bg-secondary, bg-success, bg-info, bg-warning, bg-danger, bg-dark]
 *               start: { type: string, format: date-time }
 *               end: { type: string, format: date-time }
 *               allDay: { type: boolean }
 *     responses:
 *       200:
 *         description: Event updated successfully
 */
router.put('/:id', auth(), updateEventById);

/**
 * @swagger
 * /v1/api/events/{id}:
 *   delete:
 *     summary: Delete an event (soft delete)
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Event deleted successfully
 */
router.delete('/:id', auth(), deleteEventById);

export const eventRouter = router;
