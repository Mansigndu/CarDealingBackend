import { CreateToken } from "../middleware/token.js";
import User from "../models/usermodel.js";
import bcrypt from 'bcrypt'

export async function Register(req, res) {
        // console.log(req);
    
    const { name, email, password } = req.body
    
    try {

        const check = await User.findOne({ email })
        if (check) {
            return res.status(400).json({
                Message: "Already Exists",
                data: null,
                success: false
            })
        }

        
        const hashpassword = await bcrypt.hash(password, 10)


        const userOption =  new User({
            name,
            email,
            password:hashpassword,
            userType:email === process.env.ADMIN_EMAIL ?'admin':'user'
        })

        await userOption.save()

         return res.status(201).json({
                Message: "Register Sueccessfully",
                data: userOption,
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

export async function GetAllUser(req,res) {
    try {
         const check = await User.find()
        if (check.length==0) {
            return res.status(400).json({
                Message: "Not Found",
                data: null,
                success: false
            })
        }


           return res.status(201).json({
                Message: "Data Of All User",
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

export async function GetUserByID(req,res) {
    const {id} = req.params
    try {
         const check = await User.findById(id)
        if (check) {
            return res.status(400).json({
                Message: "Not Found",
                data: null, 

                
                success: false
            })
        }


           return res.status(201).json({
                Message: "Data Of All User",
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
export async function Login(req,res) {
    const {email, password} = req.body
    try {
        const check = await User.findOne({email})
        if(!check){
            return res.status(404).json({
                Message:"Not Found",
                success: false,
                data:null
            })
        }
        const token = await CreateToken(check)
        console.log(token)


        check.token = token
        await check.save()
         return res.status(201).json({
                Message:"Login Successfully",
                success: false,
                data:{
                    userType:check.userType,
                    token
                }
            })

        
        
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            Message:"INTERNAL SERVER ERROR",
            success:false,
            data:null

        })
         
    }
    
}