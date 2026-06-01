import { NextFunction, Request, Response } from 'express';
import { Project } from '../project/project.model';
import { Task } from '../task/task.model';
import { TeamMember } from '../team-member/team-member.model';
import { Collection } from '../collection/collection.model';
import { Invoice } from '../invoice/invoice.model';
import { Event } from '../event/event.model';

export const getDashboardStats = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const [
      totalProjects,
      ongoingProjects,
      completedProjects,
      cancelledProjects,
      totalTasks,
      totalTeamMembers,
      collectionSummary,
      invoiceSummary,
    ] = await Promise.all([
      Project.countDocuments({ isDeleted: false }),
      Project.countDocuments({ isDeleted: false, status: 'in_progress' }),
      Project.countDocuments({ isDeleted: false, status: 'completed' }),
      Project.countDocuments({ isDeleted: false, status: 'cancelled' }),
      Task.countDocuments({ isDeleted: false }),
      TeamMember.countDocuments({ isDeleted: false, status: 'active' }),
      Collection.aggregate([
        { $match: { isDeleted: false } },
        {
          $group: {
            _id: null,
            totalAmount: { $sum: '$totalAmount' },
            receivedAmount: { $sum: '$receivedAmount' },
            pendingAmount: { $sum: '$pendingAmount' },
          },
        },
      ]),
      Invoice.aggregate([
        { $match: { isDeleted: false } },
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            paid: { $sum: { $cond: [{ $eq: ['$status', 'paid'] }, 1, 0] } },
            pending: { $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] } },
          },
        },
      ]),
    ]);

    const collection = collectionSummary[0] || {
      totalAmount: 0,
      receivedAmount: 0,
      pendingAmount: 0,
    };
    const invoice = invoiceSummary[0] || { total: 0, paid: 0, pending: 0 };

    res.json({
      success: true,
      statusCode: 200,
      message: 'Dashboard stats retrieved successfully',
      data: {
        projects: {
          total: totalProjects,
          ongoing: ongoingProjects,
          completed: completedProjects,
          cancelled: cancelledProjects,
        },
        tasks: { total: totalTasks },
        team: { active: totalTeamMembers },
        collection: {
          totalAmount: collection.totalAmount || 0,
          receivedAmount: collection.receivedAmount || 0,
          pendingAmount: collection.pendingAmount || 0,
        },
        invoices: {
          total: invoice.total || 0,
          paid: invoice.paid || 0,
          pending: invoice.pending || 0,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getRecentActivity = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const [recentProjects, recentTasks, upcomingEvents] = await Promise.all([
      Project.find({ isDeleted: false }).sort({ createdAt: -1 }).limit(5),
      Task.find({ isDeleted: false }).sort({ createdAt: -1 }).limit(5),
      Event.find({ isDeleted: false, start: { $gte: new Date() } })
        .sort({ start: 1 })
        .limit(5),
    ]);

    res.json({
      success: true,
      statusCode: 200,
      message: 'Recent activity retrieved successfully',
      data: {
        recentProjects,
        recentTasks,
        upcomingEvents,
      },
    });
  } catch (error) {
    next(error);
  }
};
