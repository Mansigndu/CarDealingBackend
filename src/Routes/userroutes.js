import express from 'express';
import { GetAllUser, GetUserByID, Login, Register } from '../controller/userController.js';
// import { addCar } from '../controller/carController.js';

const userRouter = express.Router()

userRouter.post('/',Register)
userRouter.get('/all',GetAllUser)
userRouter.get('/user/:id',GetUserByID)
userRouter.post('/login',Login)
// userRouter.post('/add', addCar);


export default userRouter