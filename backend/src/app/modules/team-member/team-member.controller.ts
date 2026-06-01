import { NextFunction, Request, Response } from 'express';
import { TeamMember } from './team-member.model';
import {
  teamMemberValidation,
  teamMemberUpdateValidation,
} from './team-member.validation';
import { appError } from '../../errors/appError';
import { cloudinary } from '../../config/cloudinary';

const removeAvatar = async (filePath?: string) => {
  if (!filePath) return;
  try {
    const publicId = filePath.split('/').pop()?.split('.')[0];
    if (publicId) await cloudinary.uploader.destroy(`team-members/${publicId}`);
  } catch {
    /* best-effort */
  }
};

export const createTeamMember = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = { ...req.body };
    if (req.file) payload.avatar = (req.file as any).path;

    const validated = teamMemberValidation.parse(payload);

    if (validated.email) {
      const existing = await TeamMember.findOne({ email: validated.email, isDeleted: false });
      if (existing) {
        await removeAvatar(req.file?.path);
        next(new appError('Team member with this email already exists', 400));
        return;
      }
    }

    const member = new TeamMember(validated);
    await member.save();

    res.status(201).json({
      success: true,
      statusCode: 201,
      message: 'Team member created successfully',
      data: member,
    });
  } catch (error) {
    await removeAvatar(req.file?.path);
    next(error);
  }
};

export const getAllTeamMembers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status, search, page = '1', limit = '10' } = req.query as Record<string, string>;
    const filter: Record<string, any> = { isDeleted: false };
    if (status) filter.status = status;
    if (search) {
      const rx = new RegExp(search, 'i');
      filter.$or = [
        { name: rx },
        { employeeId: rx },
        { email: rx },
        { designation: rx },
        { mobile: rx },
      ];
    }

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 10, 1);
    const skip = (pageNum - 1) * limitNum;

    const [members, total] = await Promise.all([
      TeamMember.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      TeamMember.countDocuments(filter),
    ]);

    res.json({
      success: true,
      statusCode: 200,
      message: 'Team members retrieved successfully',
      meta: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) },
      data: members,
    });
  } catch (error) {
    next(error);
  }
};

export const getTeamMemberById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const member = await TeamMember.findOne({ _id: req.params.id, isDeleted: false });
    if (!member) {
      next(new appError('Team member not found', 404));
      return;
    }
    res.json({
      success: true,
      statusCode: 200,
      message: 'Team member retrieved successfully',
      data: member,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTeamMemberById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const member = await TeamMember.findOne({ _id: req.params.id, isDeleted: false });
    if (!member) {
      await removeAvatar(req.file?.path);
      next(new appError('Team member not found', 404));
      return;
    }

    const payload: Record<string, any> = { ...req.body };
    if (req.file) payload.avatar = (req.file as any).path;

    const validated = teamMemberUpdateValidation.parse(payload);

    if (validated.email && validated.email !== member.email) {
      const existing = await TeamMember.findOne({
        email: validated.email,
        isDeleted: false,
        _id: { $ne: req.params.id },
      });
      if (existing) {
        await removeAvatar(req.file?.path);
        next(new appError('Team member with this email already exists', 400));
        return;
      }
    }

    if (req.file && member.avatar) await removeAvatar(member.avatar);

    const updated = await TeamMember.findByIdAndUpdate(req.params.id, validated, { new: true });
    res.json({
      success: true,
      statusCode: 200,
      message: 'Team member updated successfully',
      data: updated,
    });
  } catch (error) {
    await removeAvatar(req.file?.path);
    next(error);
  }
};

export const deleteTeamMemberById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const member = await TeamMember.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!member) {
      next(new appError('Team member not found', 404));
      return;
    }
    res.json({
      success: true,
      statusCode: 200,
      message: 'Team member deleted successfully',
      data: member,
    });
  } catch (error) {
    next(error);
  }
};
