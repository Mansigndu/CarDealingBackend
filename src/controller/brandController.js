import brandmodel from "../models/brandmodel.js";

export async function addBrand(req, res) {
    const { brandName, logo, description } = req.body;
    console.log(req.body);
    
    try {

        const check = await brandmodel.findOne({ brandName });

        if (check) {
            return res.status(400).json({
                Message: "Brand already exists",
                data: null,
                success: false
            });
        }

        const brand = new brandmodel({
          brandName,
            logo,
            description
        });

        await brand.save();

        return res.status(201).json({
            Message: "Brand added successfully",
            data: brand,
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
export async function GetAllbrandmodel(req,res) {
    try {
         const check = await brandmodel.find()
        if (check.length==0) {
            return res.status(400).json({
                Message: "Not Found",
                data: null,
                success: false
            })
        }


           return res.status(201).json({
                Message: "Data Of All Brandmodel",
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
export async function GetbrandmodelByID(req,res) {
    const {id} = req.params
    try {
         const check = await brandmodel.findById(id)
        if (check) {
            return res.status(400).json({
                Message: "Not Found",
                data: null, 

                
                success: false
            })
        }


           return res.status(201).json({
                Message: "Data Of All brandmodel",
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
export async function deletebrandmodel(req, res) {
    const { id } = req.params;

    try {

        const review = await brandmodel.findByIdAndDelete(id);

        if (!review) {
            return res.status(404).json({
                Message: "Review not found",
                data: null,
                success: false
            });
        }

        return res.status(200).json({
            Message: "brandmodel deleted successfully",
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
