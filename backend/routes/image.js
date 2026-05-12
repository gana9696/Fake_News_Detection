import express from 'express'
import multer from 'multer'
import { detectFromImage } from '../controllers/imageController.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

// ───────────────────────────────
// Multer Setup — Image Save Karo
// ───────────────────────────────

const storage = multer.diskStorage({

    // Image kahan save ho
    destination: (req, file, cb) => {
        cb(null, 'uploads/')
    },

    // Image ka naam kya ho
    filename: (req, file, cb) => {
        // Unique naam — time + original naam
        cb(null, Date.now() + '-' + file.originalname)
    }
})

const upload = multer({ storage })

// ───────────────────────────────
// Route
// ───────────────────────────────

router.post('/detect-image', authMiddleware, upload.single('image'), detectFromImage)

export default router