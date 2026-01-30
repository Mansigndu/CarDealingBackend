import express from "express";
import { createPayment, deletePayments, getAllPayments, getUserPayments } from "../controller/paymentController.js";


const Paymentrouter = express.Router();

Paymentrouter.post("/create", createPayment);
Paymentrouter.get("/all", getAllPayments); 
    
Paymentrouter.get("/user/:userId", getUserPayments); 
Paymentrouter.delete('/',deletePayments)


export default Paymentrouter;
