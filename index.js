import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';


import userRouter from './src/Routes/userroutes.js';
import connectDB from './src/DB/database.js';
import carRouter from './src/Routes/carroutes.js';
import brandRouter from './src/Routes/brandroutes.js';
import bookingRouter from './src/Routes/bookingroutes.js';
import reviewRouter from './src/Routes/reviewroutes.js';
import Paymentrouter from './src/Routes/paymentroutes.js';

const app = express();

app.use(cors())
app.use(express.json()) 
app.use(express.urlencoded({extended:true}))


app.use('/user',userRouter)

app.use('/car',carRouter)
app.use('/brand',brandRouter)
app.use('/booking',bookingRouter)
app.use('/review',reviewRouter)
app.use('/payment',Paymentrouter)



const port = 3000
connectDB()
.then(() => {
    app.listen(port, () => {
        console.log(`Example app listening on port http://localhost:${port}`)
    })
})
    .catch((error) => {
        console.error("Database connection error:", error);
        process.exit(1);
    });

