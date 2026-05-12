import express from 'express'
import { deleteHistory, getHistory } from '../controllers/historyController.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

router.get('/history/:userId',authMiddleware,getHistory)
router.delete("/history/:id",authMiddleware,deleteHistory)

export default router