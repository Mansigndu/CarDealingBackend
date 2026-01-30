import express from 'express';
import { createBooking, deletebookingmodel, getBooking, getbookingmodelByID } from '../controller/bookingController.js';

const bookingRouter = express.Router()
bookingRouter.post('/', createBooking);
bookingRouter.get('/', getBooking);
bookingRouter.get('/:id',getbookingmodelByID);
bookingRouter.delete('/',deletebookingmodel)
export default bookingRouter;

