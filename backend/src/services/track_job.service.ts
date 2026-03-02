import { prisma } from "../../lib/prisma";

export const TrackElementService = {

  // Create a new track element
  create: async (data: {
    userId: string;
    hostUrl: string;
    aiInfo: any;
    rawEle: any;
    websiteImage?: string ;
  }) => {
    // fallback favicon to avoid NULL issues
    const image = data.websiteImage 
      ?? `https://www.google.com/s2/favicons?sz=256&domain=${data.hostUrl}`;

    return prisma.trackElement.create({
      data: {
        userId: data.userId,
        hostUrl: data.hostUrl,
        aiInfo: data.aiInfo,
        rawEle: data.rawEle,
        websiteImage: image
      }
    });
  },

  // Group user's tracked elements by host
  getUserGroupByHost: async (userId: string) => {
    const results = await prisma.trackElement.groupBy({
      by: ["hostUrl"],
      where: { userId },
      _count: { id: true }
    });


    // attach favicon for frontend UX
    return results.map(r => ({
      hostUrl: r.hostUrl,
      count: r._count.id,
      logo: `https://www.google.com/s2/favicons?sz=64&domain=${r.hostUrl}`,
      
    }));
  },

  // Retrieve all items for a specific host
  getUserTracksByHost: async (userId: string, hostUrl: string) => {
    return prisma.trackElement.findMany({
      where: { userId, hostUrl },
      orderBy: { createdAt: "desc" }
    });
  },

  // Delete a single tracked element (secured)
  delete: async (id: string, userId: string) => {
    // deleteMany ensures user cannot delete another user's item
    return prisma.trackElement.deleteMany({
      where: { id, userId }
    });
  },

  // Delete all tracked elements for a host for the user
  deleteByHost: async (userId: string, hostUrl: string) => {
    return prisma.trackElement.deleteMany({
      where: { userId, hostUrl }
    });
  },

  // Count how many track entries the user has
  countUserTracks: async (userId: string) => {
    return prisma.trackElement.count({
      where: { userId }
    });
  }
};
