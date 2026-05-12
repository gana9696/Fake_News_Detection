import { spawn } from 'child_process'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'
import NewsCheck from '../models/NewsCheck.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)

// ───────────────────────────────
// Image Se News Detect Karo
// ───────────────────────────────

export const detectFromImage = async (req, res) => {
    try {

        const { userId } = req.body

        // Multer ne image save ki hai — path lo
       // Poora absolute path do Python ko
        const imagePath = path.resolve(req.file.path)

        console.log("Image path:", imagePath)
        console.log("UserId:", userId)

        // Python OCR script ka path
        const pythonScript = path.join(__dirname, '../../ai-model/ocr_predict.py')
        console.log("Python script path:", pythonScript)

        // Python ko image path bhejo
        const python = spawn('python', [pythonScript, imagePath], {
            stdio: ['pipe', 'pipe', 'pipe'],
            cwd: path.join(__dirname, '../../ai-model')
        })

        let result = ''
        python.stdout.on('data', (data) => {
            result += data.toString()
        })

        python.stderr.on('data', (data) => {
            console.log("Python stderr:", data.toString())
        })

        python.on('close', async (code) => {
            console.log("Result:", result)

            // Image delete karo — kaam ho gaya
            fs.unlinkSync(imagePath)

            const prediction = JSON.parse(result)

            // Agar error aaya OCR mein
            if (prediction.error) {
                return res.status(400).json({
                    message: prediction.error
                })
            }

            // MongoDB mein save karo
            const newsCheck = new NewsCheck({
                userId,
                newsText:   prediction.text,
                result:     prediction.result,
                confidence: prediction.confidence
            })
            await newsCheck.save()

            return res.status(200).json({
                result:     prediction.result,
                confidence: prediction.confidence,
                newsText:   prediction.text
            })
        })

    } catch (error) {
        console.log("Image Error:", error.message)
        res.status(500).json({
            message: "Image process nahi hua!"
        })
    }
}