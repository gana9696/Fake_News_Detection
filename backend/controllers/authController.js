import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

// ───────────────────────────────
// Register Logic
// ───────────────────────────────

export const registerUser = async (req, res) => {
    try {

        const { name, email, password } = req.body

        // Email pehle se hai kya
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: "Email already exist!" })
        }

        // Password encrypt karo
        const hashedPassword = await bcrypt.hash(password, 10)

        // Naya user banao aur save karo
        const newUser = new User({ name, email, password: hashedPassword })
        await newUser.save()

         return res.status(201).json({ message: "Register successfully" })

    } catch (error) {
        res.status(500).json({ message: "Server error!", error })
    }
}


// Login Logic


export const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body

        // User dhundo
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "Email not found!" })
        }

        // Password check karo
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "Password is not found!" })
        }

        // Token banao
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        return res.status(201).json({
            message: "Login successfully",
            token,
            user: {  _id:user._id, name: user.name, email: user.email }
        })

    } catch (error) {
        res.status(500).json({ message: "Server error!", error })
    }
}