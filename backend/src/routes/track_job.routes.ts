
import {TrackController} from '../controllers/track_job/track_job.controller';
import express from 'express';
const router = express.Router()

router.post('/track-job/create', TrackController.create)
router.get('/my-tracking', TrackController.listGrouped)
router.get('/my-tracking/:hostUrl', TrackController.listByHost)
router.delete('/:id', TrackController.deleteOne)
router.delete('/:userId/website/:host', TrackController.deleteByHost)

export default router;
