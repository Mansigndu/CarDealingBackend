import express from 'express';
import { addCar, deleteCar, getAllCar, GetCarByID } from '../controller/carController.js';
const carRouter = express.Router()


carRouter.post('/add', addCar);
carRouter.get('/all', getAllCar);
carRouter.get('/:id', GetCarByID);
carRouter.delete('/', deleteCar)





export default carRouter
