import NewsCheck from '../models/NewsCheck.js'

// ───────────────────────────────
// User ki history lo
// ───────────────────────────────

export const getHistory = async (req, res) => {
    try {

        // URL se userId lo
        const { userId } = req.params

        // Us user ki saari checks lo
        // sort → naya pehle dikhao
        const history = await NewsCheck.find({ userId })
            .sort({ createdAt: -1 })

        res.status(200).json({ history })

    } catch (error) {
        res.status(500).json({ message: "Server error!", error })
    }
}

// ───────────────────────────────
// Ek check delete karo
// ───────────────────────────────

export const deleteHistory = async (req, res) => {
    try {

        // URL se id lo
        const { id } = req.params

        // Delete karo
        await NewsCheck.findByIdAndDelete(id)

        res.status(200).json({ message: "Delete ho gaya!" })

    } catch (error) {
        res.status(500).json({ message: "Server error!", error })
    }
}