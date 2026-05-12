import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import detectRoutes from './routes/detect.js'
import historyRoutes from './routes/history.js'
import imageRoutes from './routes/image.js'

// .env file load karo
dotenv.config()

// Express app banao
const app = express()

// Middleware lagao
app.use(cors())           // React se baat kar sake
app.use(express.json())   // JSON data samjhe

// MongoDB se connect karo
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected!")
    })
    .catch((error) => {
        console.log("MongoDB error:", error)
    })


app.use('/api/auth', authRoutes)
app.use('/api', detectRoutes)
app.use('/api', historyRoutes)
app.use('/api', imageRoutes)

// Simple test route
app.get('/', (req, res) => {
    res.json({ message: "Server chal raha hai!" })
})

// Server chalaao
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server running on port  ${PORT}`)
})