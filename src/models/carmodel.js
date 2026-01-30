import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
    carName: {
        type: String,
        required: true
    },
    brand: {
        type: String,
        required: true
    },
    model: {
        type: String,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    fuelType: {
        type: String,
        enum: ["Petrol", "Diesel", "Electric"],
        required: true,
        default: "Petrol"

    },
    transmission: {
        type: String,
        enum: ["Manual", "Automatic"],
        required: true, 
        default: "Manual"

    },
    mileage: {
        type: String
    },
    description: {
        type: String
    },
    status: {
        type: String,
        default: "available"
    }
}, { timestamps: true });
carSchema.index({carName:1,brand:1})

const Car= mongoose.model("Car", carSchema);
 export default Car; 

