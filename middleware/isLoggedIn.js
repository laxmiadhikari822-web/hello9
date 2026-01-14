import jwt from 'jsonwebtoken'

export const isLogged=async(req,res,next)=>{
    try{


        const authToken=req.headers.authorization.token
        console.log(authToken)
        const token= req.cookies.authToken
        if(!token){
            return res.status(401).json({
                message:"Please login first"
            })
        }
        const decoded=await jwt.verify(token,'password')
        req.user=decoded
        next()

    
    }catch(error){
        return res.status(400).json({
        message:"Error Occured in middleware isLogged",
        error:error.message
    })
    }
}