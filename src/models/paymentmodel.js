import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    carId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Car",
        required: true
    },

    amount: {
        type: Number,
        required: true
    },

    paymentMethod: {
        type: String,
        enum: ["UPI", "Card", "NetBanking", "Cash"],
        required: true
    },

    paymentStatus: {
        type: String,
        default: "pending" // pending | success | failed
    },

    transactionId: {
        type: String
    }

}, { timestamps: true });

export default mongoose.model("Payment", paymentSchema);
