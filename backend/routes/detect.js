import express from 'express'
import { detectFromUrl, detectNews } from '../controllers/detectController.js'
import authMiddleware from '../middleware/auth.js'


const router = express.Router()
router.post('/detect', authMiddleware, detectNews)
router.post('/detect-url', authMiddleware, detectFromUrl)
export default router