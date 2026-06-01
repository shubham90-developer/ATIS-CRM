import { NextFunction, Request, Response } from 'express';
import { Event } from './event.model';
import { eventValidation, eventUpdateValidation } from './event.validation';
import { appError } from '../../errors/appError';

export const createEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = eventValidation.parse(req.body);
    const event = new Event(validated);
    await event.save();
    res.status(201).json({
      success: true,
      statusCode: 201,
      message: 'Event created successfully',
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllEvents = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { from, to, search } = req.query as Record<string, string>;
    const filter: Record<string, any> = { isDeleted: false };

    if (from || to) {
      filter.start = {};
      if (from) filter.start.$gte = new Date(from);
      if (to) filter.start.$lte = new Date(to);
    }

    if (search) {
      const rx = new RegExp(search, 'i');
      filter.$or = [{ title: rx }, { description: rx }];
    }

    const events = await Event.find(filter).sort({ start: 1 });
    res.json({
      success: true,
      statusCode: 200,
      message: 'Events retrieved successfully',
      data: events,
    });
  } catch (error) {
    next(error);
  }
};

export const getEventById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const event = await Event.findOne({ _id: req.params.id, isDeleted: false });
    if (!event) {
      next(new appError('Event not found', 404));
      return;
    }
    res.json({ success: true, statusCode: 200, message: 'Event retrieved successfully', data: event });
  } catch (error) {
    next(error);
  }
};

export const updateEventById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = eventUpdateValidation.parse(req.body);
    const updated = await Event.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      validated,
      { new: true }
    );
    if (!updated) {
      next(new appError('Event not found', 404));
      return;
    }
    res.json({
      success: true,
      statusCode: 200,
      message: 'Event updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteEventById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const event = await Event.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!event) {
      next(new appError('Event not found', 404));
      return;
    }
    res.json({ success: true, statusCode: 200, message: 'Event deleted successfully', data: event });
  } catch (error) {
    next(error);
  }
};
