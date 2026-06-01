import { NextFunction, Request, Response } from 'express';
import { ProjectCredential } from './project-credential.model';
import {
  projectCredentialValidation,
  projectCredentialUpdateValidation,
} from './project-credential.validation';
import { appError } from '../../errors/appError';

export const createProjectCredential = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = projectCredentialValidation.parse(req.body);
    const credential = new ProjectCredential(validated);
    await credential.save();
    res.status(201).json({
      success: true,
      statusCode: 201,
      message: 'Project credential created successfully',
      data: credential,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllProjectCredentials = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { search, page = '1', limit = '10' } = req.query as Record<string, string>;
    const filter: Record<string, any> = { isDeleted: false };
    if (search) {
      const rx = new RegExp(search, 'i');
      filter.$or = [{ projectName: rx }, { description: rx }];
    }

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 10, 1);
    const skip = (pageNum - 1) * limitNum;

    const [credentials, total] = await Promise.all([
      ProjectCredential.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      ProjectCredential.countDocuments(filter),
    ]);

    res.json({
      success: true,
      statusCode: 200,
      message: 'Project credentials retrieved successfully',
      meta: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) },
      data: credentials,
    });
  } catch (error) {
    next(error);
  }
};

export const getProjectCredentialById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const credential = await ProjectCredential.findOne({
      _id: req.params.id,
      isDeleted: false,
    });
    if (!credential) {
      next(new appError('Project credential not found', 404));
      return;
    }
    res.json({
      success: true,
      statusCode: 200,
      message: 'Project credential retrieved successfully',
      data: credential,
    });
  } catch (error) {
    next(error);
  }
};

export const updateProjectCredentialById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = projectCredentialUpdateValidation.parse(req.body);
    const updated = await ProjectCredential.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      validated,
      { new: true }
    );
    if (!updated) {
      next(new appError('Project credential not found', 404));
      return;
    }
    res.json({
      success: true,
      statusCode: 200,
      message: 'Project credential updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProjectCredentialById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const credential = await ProjectCredential.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!credential) {
      next(new appError('Project credential not found', 404));
      return;
    }
    res.json({
      success: true,
      statusCode: 200,
      message: 'Project credential deleted successfully',
      data: credential,
    });
  } catch (error) {
    next(error);
  }
};
