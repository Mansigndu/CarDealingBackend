import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    userType:{
        type:String,
        ennum:['admin','user'],
        def:'user'
    }
}, { timestamps: true });

userSchema.index({email:1})
const User = mongoose.model("User", userSchema);
export default User;
