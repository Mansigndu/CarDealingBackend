import Payment from "../models/paymentmodel.js";

export async function createPayment(req, res) {
    const { userId, carId, amount, paymentMethod, transactionId } = req.body;

    try {

        const payment = new Payment({
            userId,
            carId,
            amount,
            paymentMethod,
            transactionId,
            paymentStatus: "success"
        });

        await payment.save();

        return res.status(201).json({
            Message: "Payment successful",
            data: payment,
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            Message: "INTERNAL SERVER ERROR ",
            data: null,
            success: false
        });
    }
}
export async function getAllPayments(req, res) {
    try {

        const payments = await Payment.find()
            .populate("userId", "name email")
            .populate("carId", "carName price");

        return res.status(200).json({
            Message: "Payments fetched successfully",
            data: payments,
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            Message: "INTERNAL SERVER ERROR",
            data: null,
            success: false
        });
    }
}
export async function getUserPayments(req, res) {
    const { userId } = req.params;

    try {

        const payments = await Payment.find({ userId })
            .populate("carId", "carName price");

        return res.status(200).json({
            Message: "User payments fetched",
            data: payments,
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            Message: "INTERNAL SERVER ERROR",
            data: null,
            success: false
        });
    }
}
export async function deletePayments(req, res) {
    const { id } = req.params;

    try {

        const review = await Payment.findByIdAndDelete(id);

        if (!review) {
            return res.status(404).json({
                Message: "Payment not found",
                data: null,
                success: false
            });
        }

        return res.status(200).json({
            Message: "Payment deleted successfully",
            data: review,
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            Message: "INTERNAL SERVER ERROR",
            data: null,
            success: false
        });
    }
}
