import { spawn } from 'child_process'
import path from 'path'
import { fileURLToPath } from 'url'
import NewsCheck from '../models/NewsCheck.js'
import axios from 'axios'
import * as cheerio from 'cheerio'

const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)

export const detectNews = async (req, res) => {
    try {

        const { text, userId } = req.body

        const pythonScript = path.join(__dirname, '../../ai-model/predict.py')

        console.log("Python path:", pythonScript)
        console.log("Text:", text)

        // Sahi spawn — options andar hain
        const python = spawn('python', [pythonScript, text], {
            stdio: ['pipe', 'pipe', 'pipe'],
            cwd: path.join(__dirname, '../../ai-model')
        })

        // Result save karo
        let result = ''
        python.stdout.on('data', (data) => {
            result += data.toString()
        })

        // Error dekho
        python.stderr.on('data', (data) => {
            console.log("Python stderr:", data.toString())
        })

        python.on('close', async (code) => {
            console.log("Result:", result)
            console.log("Result length:", result.length)

            const prediction = JSON.parse(result)

            const newsCheck = new NewsCheck({
                userId,
                newsText:   text,
                result:     prediction.result,
                confidence: prediction.confidence
            })
            await newsCheck.save()

            return res.status(200).json({
                result:     prediction.result,
                confidence: prediction.confidence
            })
        })

    } catch (error) {
        console.log("Error:", error)
        res.status(500).json({ message: "Server error!", error })
    }
}




// ───────────────────────────────
// URL Se News Text Nikalo
// ───────────────────────────────

export const detectFromUrl = async (req, res) => {
    try {

        const { url, userId } = req.body

        // URL se page download karo
        console.log("URL fetch ho raha hai:", url)
        const response = await axios.get(url, {
            headers: {
                // Browser jaisa request bhejo
                // Warna kuch sites block kar deti hain
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        })

        // HTML page mila — ab text nikalo
        const html = response.data

        // Cheerio se HTML parse karo
        // Jaise jQuery karta hai
        const $ = cheerio.load(html)

        // Unwanted elements hato
        $('script').remove()   // JavaScript hato
        $('style').remove()    // CSS hato
        $('nav').remove()      // Navigation hato
        $('footer').remove()   // Footer hato
        $('header').remove()   // Header hato

        // Article ka main text nikalo
        // p tags mein news ka content hota hai
        let newsText = ''
        $('p').each((i, element) => {
            newsText += $(element).text() + ' '
        })

        // Text clean karo
        newsText = newsText.trim()

        // Agar text nahi mila
        if (newsText.length < 50) {
            return res.status(400).json({
                message: "URL se text nahi nikla — manually paste karo!"
            })
        }

        // Pehle 1000 characters lo — model ke liye kaafi hai
        newsText = newsText.substring(0, 1000)

        console.log("Text nikla:", newsText.substring(0, 100) + "...")

        // Ab same Python model ko call karo
        const pythonScript = path.join(__dirname, '../../ai-model/predict.py')

        const python = spawn('python', [pythonScript, newsText], {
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

            const prediction = JSON.parse(result)

            // MongoDB mein save karo
            const newsCheck = new NewsCheck({
                userId,
                newsText:   newsText.substring(0, 200),  // Sirf pehle 200 chars save karo
                result:     prediction.result,
                confidence: prediction.confidence
            })
            await newsCheck.save()

            return res.status(200).json({
                result:     prediction.result,
                confidence: prediction.confidence,
                newsText:   newsText.substring(0, 200)
            })
        })

    } catch (error) {
        console.log("URL Error:", error.message)
        res.status(500).json({
            message: "URL fetch nahi hua — check karo URL sahi hai!"
        })
    }
}