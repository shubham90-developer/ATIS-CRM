import { NextFunction, Request, Response } from 'express';
import { Collection } from './collection.model';
import {
  collectionValidation,
  collectionUpdateValidation,
} from './collection.validation';
import { appError } from '../../errors/appError';

export const createCollection = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = collectionValidation.parse(req.body);
    const collection = new Collection(validated);
    await collection.save();
    res.status(201).json({
      success: true,
      statusCode: 201,
      message: 'Collection created successfully',
      data: collection,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllCollections = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      status,
      priority,
      paymentMethod,
      search,
      page = '1',
      limit = '10',
    } = req.query as Record<string, string>;

    const filter: Record<string, any> = { isDeleted: false };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (paymentMethod) filter.paymentMethod = paymentMethod;

    if (search) {
      const rx = new RegExp(search, 'i');
      filter.$or = [
        { projectName: rx },
        { quotationNumber: rx },
        { lpoNumber: rx },
        { ownerName: rx },
        { ownerEmail: rx },
      ];
    }

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 10, 1);
    const skip = (pageNum - 1) * limitNum;

    const [collections, total] = await Promise.all([
      Collection.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Collection.countDocuments(filter),
    ]);

    res.json({
      success: true,
      statusCode: 200,
      message: 'Collections retrieved successfully',
      meta: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) },
      data: collections,
    });
  } catch (error) {
    next(error);
  }
};

export const getCollectionDashboard = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const [summary] = await Collection.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: null,
          totalCount: { $sum: 1 },
          totalAmount: { $sum: '$totalAmount' },
          receivedAmount: { $sum: '$receivedAmount' },
          pendingAmount: { $sum: '$pendingAmount' },
          paidCount: {
            $sum: { $cond: [{ $eq: ['$status', 'paid'] }, 1, 0] },
          },
          pendingCount: {
            $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] },
          },
          unpaidCount: {
            $sum: { $cond: [{ $eq: ['$status', 'unpaid'] }, 1, 0] },
          },
        },
      },
    ]);

    const data = summary || {
      totalCount: 0,
      totalAmount: 0,
      receivedAmount: 0,
      pendingAmount: 0,
      paidCount: 0,
      pendingCount: 0,
      unpaidCount: 0,
    };
    delete (data as any)._id;

    res.json({
      success: true,
      statusCode: 200,
      message: 'Collection dashboard retrieved successfully',
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const getCollectionById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const collection = await Collection.findOne({ _id: req.params.id, isDeleted: false });
    if (!collection) {
      next(new appError('Collection not found', 404));
      return;
    }
    res.json({
      success: true,
      statusCode: 200,
      message: 'Collection retrieved successfully',
      data: collection,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCollectionById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const collection = await Collection.findOne({ _id: req.params.id, isDeleted: false });
    if (!collection) {
      next(new appError('Collection not found', 404));
      return;
    }

    const validated = collectionUpdateValidation.parse(req.body);
    Object.assign(collection, validated);
    await collection.save();

    res.json({
      success: true,
      statusCode: 200,
      message: 'Collection updated successfully',
      data: collection,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCollectionById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const collection = await Collection.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!collection) {
      next(new appError('Collection not found', 404));
      return;
    }
    res.json({
      success: true,
      statusCode: 200,
      message: 'Collection deleted successfully',
      data: collection,
    });
  } catch (error) {
    next(error);
  }
};
