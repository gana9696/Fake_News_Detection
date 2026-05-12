import jwt from 'jsonwebtoken'

// ───────────────────────────────
// JWT Middleware
// Har protected route pe chalega
// ───────────────────────────────

const authMiddleware = (req, res, next) => {
    try {

        // Header se token lo
        // React har request mein token bhejega
        const token = req.headers.authorization?.split(' ')[1]

        // Token hai ya nahi check karo
        if (!token) {
            return res.status(401).json({ message: "Login karo pehle!" })
        }

        // Token verify karo
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // UserId request mein add karo
        // Taaki controller mein use kar sakein
        req.userId = decoded.userId

        // Aage jao
        next()

    } catch (error) {
        res.status(401).json({ message: "Token galat hai!" })
    }
}

export default authMiddleware