import mongoose from "mongoose"

const userSchema = new mongoose.Schema({

    name:{
        type:String,
        require:true
    },
     email: {
        type: String,
        required: true,
        unique: true    // Ek email ek baar hi ho
    },

    // User ka password
    password: {
        type: String,
        required: true
    }

}, {
    // Automatically createdAt aur updatedAt save hoga
    timestamps: true
})

// Model export karo
export default mongoose.model('User', userSchema)
