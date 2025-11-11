import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getDashboardData = async (tenantId: string) => {
  const totalContacts = await prisma.contact.count({
    where: { tenantId },
  });

  const activeCampaigns = await prisma.campaign.count({
    where: { tenantId, status: 'RUNNING' },
  });

  const activeConnections = await prisma.whatsAppSession.count({
    where: { tenantId, status: 'CONNECTED' },
  });

  const recentCampaigns = await prisma.campaign.findMany({
    where: { tenantId },
    orderBy: { criadoEm: 'desc' },
    take: 5,
    select: {
      id: true,
      nome: true,
      status: true,
    },
  });

  return {
    totalContacts,
    activeCampaigns,
    activeConnections,
    recentCampaigns,
  };
};
