
import bookingmodel from '../models/bookingmodel.js';
 export async function createBooking(req,res) {
    console.log(req.body);
    
    const{userId,carId, message,bookingDate, status} = req.body
    try {
        const check = bookingmodel.findOne({userId })
        if(check){
            return res.status(400).json({
                Message:"Booking already exists",
                data:null,
                success:false
            })
            
        }
        const booking = new bookingmodel({
            userId,
            carId,
            message,
            bookingDate:new Date(),
            status
        })
        await booking.save()
        return res.status(201).json({
            Message:"Booking created successfully",
            data:booking,
            success:true
        })

        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            Message: "INTERNAL SERVER ERROR",
            data:null,
            success:false
        })
        
    }
    
 }
 export async function getBooking(req,res) {
     try {
          const check = await bookingmodel.find()
         if (check.length==0) {
             return res.status(400).json({
                 Message: "Not Found",
                 data: null,
                 success: false
             })
         }
 
 
            return res.status(201).json({
                 Message: "Data Of All bookingmodel",
                 data: check,
                 success: true
             })
 
         
     } catch (error) {
         console.log(error);
         return res.status(500).json({
             Message: "INTERNAL SERVER ERROR",
             data: null,
             success: false
         })
     }
 }
 export async function getbookingmodelByID(req,res) {
     const {id} = req.params
     try {
          const check = await bookingmodel.findById(id)
         if (check) {
             return res.status(400).json({
                 Message: "Not Found",
                 data: null, 
 
                 
                 success: false
             })
         }
 
 
            return res.status(201).json({
                 Message: "Data Of All bookingmodel",
                 data: check,
                 success: true
             })
 
         
     } catch (error) {
         console.log(error);
         return res.status(500).json({
             Message: "INTERNAL SERVER ERROR",
             data: null,
             success: false
         })
     }
 }
 export async function deletebookingmodel(req, res) {
     const { id } = req.params;
 
     try {
 
         const review = await bookingmodel.findByIdAndDelete(id);
 
         if (!review) {
             return res.status(404).json({
                 Message: "Review not found",
                 data: null,
                 success: false
             });
         }
 
         return res.status(200).json({
             Message: "bookingmodel deleted successfully",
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
