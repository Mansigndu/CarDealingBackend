import Car from "../models/carmodel.js";

export async function addCar(req, res) {
    const {
        carName,
        brand,
        model,
        year,
        price,
        fuelType,
        transmission,
        mileage,
        description
    } = req.body;

    try {

        const car = new Car({
            carName,
            brand,
            model,
            year,
            price,
            fuelType,
            transmission,
            mileage,
            description
        });

        await car.save();

        return res.status(201).json({
            Message: "Car Added Successfully",
            data: car,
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
export async function getAllCar(req,res) {
    try {
         const check = await Car.find()
        if (check.length==0) {
            return res.status(400).json({
                Message: "Not Found",
                data: null,
                success: false
            })
        }


           return res.status(201).json({
                Message: "Data Of All Car",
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
export async function GetCarByID(req,res) {
    const {id} = req.params
    try {
         const check = await Car.findById(id)
        if (check) {
            return res.status(400).json({
                Message: "Not Found",
                data: null, 

                
                success: false
            })
        }


           return res.status(201).json({
                Message: "Data Of All Car",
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
export async function deleteCar(req, res) {
    const { id } = req.params;

    try {

        const review = await Car.findByIdAndDelete(id);

        if (!review) {
            return res.status(404).json({
                Message: "Review not found",
                data: null,
                success: false
            });
        }

        return res.status(200).json({
            Message: "Cardeleted successfully",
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
