import { TrackElementService } from '../../services/track_job.service.js'
import { getUserFromToken } from '../../utils/getUserFromToken.js';

export const TrackController = {
  create: async (req:any, res:any) => {
    try {
      const { userId, hostUrl, aiInfo, rawEle, websiteImage } = req.body

      if (!userId || !hostUrl || !aiInfo || !rawEle) {
        return res.status(400).json({ error: 'Missing required fields' })
      }
      console.log(userId,hostUrl,aiInfo);

      const result = await TrackElementService.create({
        userId,
        hostUrl,
        aiInfo,
        rawEle,
        websiteImage
      })

      res.json(result)
    } catch (err:any) {
      res.status(500).json({ error: err.message })
    }
  },

  listGrouped: async (req:any, res:any) => {
    try {
      const userId = getUserFromToken(req.headers.authorization?.split(" ")[1])?.id
      if(!userId) {
        return res.status(401).json({ error: "Unauthorized" })
      }

      const result = await TrackElementService.getUserGroupByHost(userId)

      res.json(result)
    } catch (err:any) {
      res.status(500).json({ error: err.message })
    }
  },

  listByHost: async (req:any, res:any) => {
    try {
      console.log("Received request for host:", req.params.hostUrl); // Debug log
      const hostUrl = req.params.hostUrl
      console.log("Host param:", hostUrl); // Debug log
      const userId = getUserFromToken(req.headers.authorization?.split(" ")[1])?.id
      if(!userId) {
        return res.status(401).json({ error: "Unauthorized" })
      }

      const result = await TrackElementService.getUserTracksByHost(userId, hostUrl)

      res.json(result)
    } catch (err:any) {
      res.status(500).json({ error: err.message })
    }
  },

  deleteOne: async (req:any, res:any) => {
    try {
      const { id } = req.params
      await TrackElementService.delete(id, req.body.userId)
      res.json({ success: true })
    } catch (err:any) {
      res.status(500).json({ error: err.message })
    }
  },

  deleteByHost: async (req:any, res:any) => {
    try {
      const { userId, host } = req.params
      await TrackElementService.deleteByHost(userId, host)
      res.json({ success: true })
    } catch (err:any) {
      res.status(500).json({ error: err.message })
    }
  }
}

