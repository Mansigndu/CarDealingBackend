    import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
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
    message: {
        type: String
    },
    bookingDate: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        default: "pending"
    }
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
