import Review from "../models/reviewmodel.js";

// ✅ ADD REVIEW
export async function addReview(req, res) {
    const { userId, carId, rating, comment } = req.body;

    try {

        const check = await Review.findOne({ userId, carId });

        if (check) {
            return res.status(400).json({
                Message: "You already reviewed this car",
                data: null,
                success: false
            });
        }

        const reviewOption = new Review({
            userId,
            carId,
            rating,
            comment
        });

        await reviewOption.save();

        return res.status(201).json({
            Message: "Review added successfully",
            data: reviewOption,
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


// ✅ GET CAR REVIEWS
export async function getCarReviews(req, res) {
   

    try {

       const reviews = await Review.find()
  .populate([
    { path: "userId", select: "name " },
    { path: "carId", select: "carName" }
  ]);

        return res.status(200).json({
            Message: "Reviews fetched successfully",
            data: reviews,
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

export async function deleteReview(req, res) {
    const { id } = req.params;

    try {

        const review = await Review.findByIdAndDelete(id);

        if (!review) {
            return res.status(404).json({
                Message: "Review not found",
                data: null,
                success: false
            });
        }

        return res.status(200).json({
            Message: "Review deleted successfully",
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

