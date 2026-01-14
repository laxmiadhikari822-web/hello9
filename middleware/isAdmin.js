import User from "../models/User.js"



export const isAdmin=async(req,res,next)=>{

    try{

        const user=req.user

        const userExist=await User.findOne({email:user.email})

        if(!userExist){
            return res.status(400).json({
                message:"You're not allowed"
            })

        }

        if(userExist.role!=='ADMIN'){
            return res.status(400).json({
                message:"you're not admin"
            })
        }

        next()

    

    }catch(error){
        return res.status(400).json({
            message:"not a admin"
        })
    }
    
}