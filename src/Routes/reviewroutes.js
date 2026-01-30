import express from 'express'
import { addReview,deleteReview,getCarReviews } from '../controller/reviewController.js'
const reviewRouter = express.Router()
reviewRouter.post('/',addReview)
reviewRouter.get('/all', getCarReviews);
reviewRouter.delete('/',deleteReview);


export default reviewRouter