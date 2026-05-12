import mongoose from 'mongoose'

// News check history ka structure
const newsCheckSchema = new mongoose.Schema({

    // Kis user ne check kiya
    // User.js se connected hai
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    // Kaunsi news check ki
    newsText: {
        type: String,
        required: true
    },

    // Result kya aaya — FAKE ya REAL
    result: {
        type: String,
        required: true
    },

    // Kitne percent confident tha model
    confidence: {
        type: Number,
        required: true
    }

}, {
    // Automatically time save hoga
    timestamps: true
})

// Model export karo
export default mongoose.model('NewsCheck', newsCheckSchema)