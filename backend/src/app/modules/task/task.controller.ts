import { NextFunction, Request, Response } from 'express';
import { Task } from './task.model';
import {
  taskValidation,
  taskUpdateValidation,
  taskStatusUpdateValidation,
} from './task.validation';
import { appError } from '../../errors/appError';
import { cloudinary } from '../../config/cloudinary';

const removeTaskAsset = async (filePath?: string) => {
  if (!filePath) return;
  try {
    const publicId = filePath.split('/').pop()?.split('.')[0];
    if (publicId) await cloudinary.uploader.destroy(`tasks/${publicId}`);
  } catch {
    /* best-effort */
  }
};

export const createTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = { ...req.body };
    if (req.file) payload.attachment = (req.file as any).path;

    const validated = taskValidation.parse(payload);
    const task = new Task(validated);
    await task.save();

    res.status(201).json({
      success: true,
      statusCode: 201,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    await removeTaskAsset(req.file?.path);
    next(error);
  }
};

export const getAllTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      status,
      priority,
      assignee,
      projectId,
      search,
      page = '1',
      limit = '10',
    } = req.query as Record<string, string>;

    const filter: Record<string, any> = { isDeleted: false };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (assignee) filter.assignee = assignee;
    if (projectId) filter.projectId = projectId;

    if (search) {
      const rx = new RegExp(search, 'i');
      filter.$or = [{ title: rx }, { description: rx }, { projectName: rx }];
    }

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 10, 1);
    const skip = (pageNum - 1) * limitNum;

    const [tasks, total] = await Promise.all([
      Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Task.countDocuments(filter),
    ]);

    res.json({
      success: true,
      statusCode: 200,
      message: 'Tasks retrieved successfully',
      meta: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

export const getKanbanTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { assignee, projectId } = req.query as Record<string, string>;
    const filter: Record<string, any> = { isDeleted: false };
    if (assignee) filter.assignee = assignee;
    if (projectId) filter.projectId = projectId;

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    const grouped = {
      new: tasks.filter((t) => t.status === 'new'),
      scheduled: tasks.filter((t) => t.status === 'scheduled'),
      progress: tasks.filter((t) => t.status === 'progress'),
      completed: tasks.filter((t) => t.status === 'completed'),
    };

    res.json({
      success: true,
      statusCode: 200,
      message: 'Kanban tasks retrieved successfully',
      data: grouped,
    });
  } catch (error) {
    next(error);
  }
};

export const getTaskById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, isDeleted: false });
    if (!task) {
      next(new appError('Task not found', 404));
      return;
    }
    res.json({ success: true, statusCode: 200, message: 'Task retrieved successfully', data: task });
  } catch (error) {
    next(error);
  }
};

export const updateTaskById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, isDeleted: false });
    if (!task) {
      await removeTaskAsset(req.file?.path);
      next(new appError('Task not found', 404));
      return;
    }

    const payload: Record<string, any> = { ...req.body };
    if (req.file) payload.attachment = (req.file as any).path;

    const validated = taskUpdateValidation.parse(payload);

    if (req.file && task.attachment) await removeTaskAsset(task.attachment);

    const updated = await Task.findByIdAndUpdate(req.params.id, validated, { new: true });

    res.json({
      success: true,
      statusCode: 200,
      message: 'Task updated successfully',
      data: updated,
    });
  } catch (error) {
    await removeTaskAsset(req.file?.path);
    next(error);
  }
};

export const updateTaskStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status } = taskStatusUpdateValidation.parse(req.body);

    const updated = await Task.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { status },
      { new: true }
    );

    if (!updated) {
      next(new appError('Task not found', 404));
      return;
    }

    res.json({
      success: true,
      statusCode: 200,
      message: 'Task status updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTaskById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!task) {
      next(new appError('Task not found', 404));
      return;
    }
    res.json({ success: true, statusCode: 200, message: 'Task deleted successfully', data: task });
  } catch (error) {
    next(error);
  }
};
