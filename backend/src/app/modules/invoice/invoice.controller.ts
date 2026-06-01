import { NextFunction, Request, Response } from 'express';
import { Invoice } from './invoice.model';
import { invoiceValidation, invoiceUpdateValidation } from './invoice.validation';
import { appError } from '../../errors/appError';

const generateInvoiceNumber = async (): Promise<string> => {
  const last = await Invoice.findOne().sort({ createdAt: -1 });
  if (!last || !last.invoiceNumber) return 'INV-001';
  const match = last.invoiceNumber.match(/(\d+)$/);
  const next = match ? parseInt(match[1], 10) + 1 : 1;
  return `INV-${String(next).padStart(3, '0')}`;
};

export const createInvoice = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = { ...req.body };
    if (!payload.invoiceNumber) payload.invoiceNumber = await generateInvoiceNumber();

    const validated = invoiceValidation.parse(payload);

    const existing = await Invoice.findOne({
      invoiceNumber: validated.invoiceNumber,
      isDeleted: false,
    });
    if (existing) {
      next(new appError('Invoice with this number already exists', 400));
      return;
    }

    const invoice = new Invoice(validated);
    await invoice.save();

    res.status(201).json({
      success: true,
      statusCode: 201,
      message: 'Invoice created successfully',
      data: invoice,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllInvoices = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      status,
      search,
      from,
      to,
      page = '1',
      limit = '10',
    } = req.query as Record<string, string>;

    const filter: Record<string, any> = { isDeleted: false };
    if (status) filter.status = status;
    if (from || to) {
      filter.issueDate = {};
      if (from) filter.issueDate.$gte = new Date(from);
      if (to) filter.issueDate.$lte = new Date(to);
    }
    if (search) {
      const rx = new RegExp(search, 'i');
      filter.$or = [
        { invoiceNumber: rx },
        { 'issuedFrom.name': rx },
        { 'issuedFrom.email': rx },
      ];
    }

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 10, 1);
    const skip = (pageNum - 1) * limitNum;

    const [invoices, total] = await Promise.all([
      Invoice.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Invoice.countDocuments(filter),
    ]);

    res.json({
      success: true,
      statusCode: 200,
      message: 'Invoices retrieved successfully',
      meta: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) },
      data: invoices,
    });
  } catch (error) {
    next(error);
  }
};

export const getInvoiceStats = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const [summary] = await Invoice.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: null,
          totalInvoices: { $sum: 1 },
          pendingInvoices: { $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] } },
          paidInvoices: { $sum: { $cond: [{ $eq: ['$status', 'paid'] }, 1, 0] } },
          cancelledInvoices: { $sum: { $cond: [{ $eq: ['$status', 'cancel'] }, 1, 0] } },
          totalAmount: { $sum: '$grandTotal' },
        },
      },
    ]);

    const data = summary || {
      totalInvoices: 0,
      pendingInvoices: 0,
      paidInvoices: 0,
      cancelledInvoices: 0,
      totalAmount: 0,
    };
    delete (data as any)._id;

    res.json({
      success: true,
      statusCode: 200,
      message: 'Invoice stats retrieved successfully',
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const getInvoiceById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const invoice = await Invoice.findOne({ _id: req.params.id, isDeleted: false });
    if (!invoice) {
      next(new appError('Invoice not found', 404));
      return;
    }
    res.json({
      success: true,
      statusCode: 200,
      message: 'Invoice retrieved successfully',
      data: invoice,
    });
  } catch (error) {
    next(error);
  }
};

export const updateInvoiceById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const invoice = await Invoice.findOne({ _id: req.params.id, isDeleted: false });
    if (!invoice) {
      next(new appError('Invoice not found', 404));
      return;
    }

    const payload: Record<string, any> = { ...req.body };
    const validated = invoiceUpdateValidation.parse(payload);

    if (validated.invoiceNumber && validated.invoiceNumber !== invoice.invoiceNumber) {
      const existing = await Invoice.findOne({
        invoiceNumber: validated.invoiceNumber,
        isDeleted: false,
        _id: { $ne: req.params.id },
      });
      if (existing) {
        next(new appError('Invoice with this number already exists', 400));
        return;
      }
    }

    Object.assign(invoice, validated);
    await invoice.save();

    res.json({
      success: true,
      statusCode: 200,
      message: 'Invoice updated successfully',
      data: invoice,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteInvoiceById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const invoice = await Invoice.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!invoice) {
      next(new appError('Invoice not found', 404));
      return;
    }
    res.json({
      success: true,
      statusCode: 200,
      message: 'Invoice deleted successfully',
      data: invoice,
    });
  } catch (error) {
    next(error);
  }
};
