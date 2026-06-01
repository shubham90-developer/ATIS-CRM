import { NextFunction, Request, Response } from 'express';
import { Project } from './project.model';
import {
  projectValidation,
  projectUpdateValidation,
} from './project.validation';
import { appError } from '../../errors/appError';
import { cloudinary } from '../../config/cloudinary';

// Helper: remove a cloudinary asset uploaded under the projects folder, if any
const removeProjectAsset = async (filePath?: string) => {
  if (!filePath) return;
  try {
    const publicId = filePath.split('/').pop()?.split('.')[0];
    if (publicId) {
      await cloudinary.uploader.destroy(`projects/${publicId}`);
    }
  } catch {
    // best-effort cleanup
  }
};

export const createProject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const payload = { ...req.body };

    // Attach uploaded file URL if present
    if (req.file) {
      payload.file = (req.file as any).path;
    }

    const validatedData = projectValidation.parse(payload);

    // Duplicate name check (soft-delete aware)
    const existing = await Project.findOne({
      name: validatedData.name,
      isDeleted: false,
    });
    if (existing) {
      await removeProjectAsset(req.file?.path);
      next(new appError('Project with this name already exists', 400));
      return;
    }

    const project = new Project(validatedData);
    await project.save();

    res.status(201).json({
      success: true,
      statusCode: 201,
      message: 'Project created successfully',
      data: project,
    });
    return;
  } catch (error) {
    await removeProjectAsset(req.file?.path);
    next(error);
  }
};

export const getAllProjects = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      status,
      priority,
      projectManager,
      search,
      page = '1',
      limit = '10',
    } = req.query as Record<string, string>;

    const filter: Record<string, any> = { isDeleted: false };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (projectManager) filter.projectManager = projectManager;

    if (search) {
      const rx = new RegExp(search, 'i');
      filter.$or = [
        { name: rx },
        { description: rx },
        { quotationNumber: rx },
        { lpoNumber: rx },
        { ownerName: rx },
        { ownerEmail: rx },
      ];
    }

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 10, 1);
    const skip = (pageNum - 1) * limitNum;

    const [projects, total] = await Promise.all([
      Project.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Project.countDocuments(filter),
    ]);

    res.json({
      success: true,
      statusCode: 200,
      message: 'Projects retrieved successfully',
      meta: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
      data: projects,
    });
    return;
  } catch (error) {
    next(error);
  }
};

export const getProjectById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      isDeleted: false,
    });

    if (!project) {
      next(new appError('Project not found', 404));
      return;
    }

    res.json({
      success: true,
      statusCode: 200,
      message: 'Project retrieved successfully',
      data: project,
    });
    return;
  } catch (error) {
    next(error);
  }
};

export const updateProjectById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const projectId = req.params.id;

    const project = await Project.findOne({
      _id: projectId,
      isDeleted: false,
    });

    if (!project) {
      await removeProjectAsset(req.file?.path);
      next(new appError('Project not found', 404));
      return;
    }

    const payload: Record<string, any> = { ...req.body };

    if (req.file) {
      payload.file = (req.file as any).path;
    }

    const validatedData = projectUpdateValidation.parse(payload);

    // Duplicate name check when name is being changed
    if (validatedData.name && validatedData.name !== project.name) {
      const existing = await Project.findOne({
        name: validatedData.name,
        isDeleted: false,
        _id: { $ne: projectId },
      });
      if (existing) {
        await removeProjectAsset(req.file?.path);
        next(new appError('Project with this name already exists', 400));
        return;
      }
    }

    // If a new file was uploaded, remove the old one
    if (req.file && project.file) {
      await removeProjectAsset(project.file);
    }

    const updated = await Project.findByIdAndUpdate(projectId, validatedData, {
      new: true,
    });

    res.json({
      success: true,
      statusCode: 200,
      message: 'Project updated successfully',
      data: updated,
    });
    return;
  } catch (error) {
    await removeProjectAsset(req.file?.path);
    next(error);
  }
};

export const deleteProjectById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );

    if (!project) {
      next(new appError('Project not found', 404));
      return;
    }

    res.json({
      success: true,
      statusCode: 200,
      message: 'Project deleted successfully',
      data: project,
    });
    return;
  } catch (error) {
    next(error);
  }
};
