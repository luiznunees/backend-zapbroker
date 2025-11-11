import { Request, Response } from 'express';
import * as DashboardService from '../services/dashboardService';

export const getDashboardData = async (req: Request, res: Response) => {
  try {
    const tenantId = req.user.tenantId;
    const data = await DashboardService.getDashboardData(tenantId);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching dashboard data', error });
  }
};
