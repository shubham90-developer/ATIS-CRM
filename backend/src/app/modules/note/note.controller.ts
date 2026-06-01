import { NextFunction, Request, Response } from 'express';
import { Note } from './note.model';
import { noteValidation, noteUpdateValidation } from './note.validation';
import { appError } from '../../errors/appError';

export const createNote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = noteValidation.parse(req.body);
    const note = new Note(validated);
    await note.save();
    res.status(201).json({
      success: true,
      statusCode: 201,
      message: 'Note created successfully',
      data: note,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllNotes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { search } = req.query as Record<string, string>;
    const filter: Record<string, any> = { isDeleted: false };
    if (search) {
      filter.content = new RegExp(search, 'i');
    }
    const notes = await Note.find(filter).sort({ updatedAt: -1 });
    res.json({
      success: true,
      statusCode: 200,
      message: 'Notes retrieved successfully',
      data: notes,
    });
  } catch (error) {
    next(error);
  }
};

export const getNoteById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, isDeleted: false });
    if (!note) {
      next(new appError('Note not found', 404));
      return;
    }
    res.json({ success: true, statusCode: 200, message: 'Note retrieved successfully', data: note });
  } catch (error) {
    next(error);
  }
};

export const updateNoteById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = noteUpdateValidation.parse(req.body);
    const updated = await Note.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      validated,
      { new: true }
    );
    if (!updated) {
      next(new appError('Note not found', 404));
      return;
    }
    res.json({
      success: true,
      statusCode: 200,
      message: 'Note updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteNoteById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!note) {
      next(new appError('Note not found', 404));
      return;
    }
    res.json({ success: true, statusCode: 200, message: 'Note deleted successfully', data: note });
  } catch (error) {
    next(error);
  }
};
