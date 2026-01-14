import User from "../models/User.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import{otpGen}from "../utils/generator.js"
import { sendMail } from "../Services/sendMail.js"
import Otp from "../models/Otp.js"


export const register =async(req,res)=>{
    try {
        const { fullname ,email,password ,phone }=req.body
        if (!email || !password|| !fullname){
            return res.status (400).json({message :"some fields missing",})
        }

        const userExist = await User.find({ email:email})
        if (userExist[0]){
        return res.status(400).json({message:"user already exits"})
    }

     const hashPassword =bcrypt.hashSync(password,9)

     const data = await User.create({ 
        email,
        fullname,
        password: hashPassword
     })



     const emailExit =await Otp.findOne({email})
     const otp=await otpGen()

     if(emailExit){
        await Otp.findOneAndUpdate({email},{
        otp: otp,
        isUsed :false
     })
    }else {
        await Otp.create ({
            email:email,
            otp:otp,
            isUsed:false
        })
    }
    await sendMail(otp,email)
   return res.status(200).json({ 
        message:"verification mail.send successfully",
        data
    })

    // return res.status(200).json({
    //     message:"register succesfully",
    //     data:data
    // })


         } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message:"error to register user",
            error: error.message
        })
    }
}

    
 export const login = async(req,res)=>{
    try { 

        const {email, password} = req.body
        const userExist = await User.find ({email})
        if (!userExist[0]){
        return res.status(400).json({message:"user dosent exist  to login"})
     } 

     const isPasswordMatch =bcrypt.compareSync(password,userExist[0].password)

       if(!isPasswordMatch){
         return res.status(400).json({message:"password doesnt match"})
       }


        //  if(!password !==userExist[0].password){
        
        //     return res.status(400).json({message:"password doesnt mathch"})

        //  }



         const payload ={
            email : userExist[0].email,
             phone : userExist[0].phone,
              fullname :userExist[0].fullname
         }

         const token = jwt .sign(payload,"thisissecretpassword")
         res.cookie('authToken',token)
         return res.status(200).json({
            message:"logged in successfully",
            data:payload,
            token,
         })

        //   return res.status(200).json({
        //     message:"logged in successfully",
        //     data :userExist[0]
        //   })
        } 

    catch(error) {
        console.log(error.message)
        res.status(500).json({
            message:"failed to login",
            error: error.message
        }) 
    }
}


