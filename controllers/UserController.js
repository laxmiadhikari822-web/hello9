import User from "../models/User.js"

    export const  hello= (req,res)=>{
     try {
          res.send("hello")
     }
     catch(error){

     }
}   



export const createUser=   async(req,res)=>{

    try {
      const {email,password , fullname} =   req.body

       const result = await User.create({
            fullname : fullname,
            email :  email,
            password : password
        })

        res.status(200).json({
            message : "User created successfully",
            data : result
        })

    } catch (error) {
        console.log("error ocured",error.message);
        res.status(400).json({
            message : "error occured to create user",
            error : error.message
        })
    }
}

    export const deleteUser  = async(req,res)=>{

    try{
        const userId = req.params.id
        const result= await User.findByIdAndDelete(userId)
         res.status(200).json({
            message : "deleted successfully",
            data : result
         })

    }catch (error){
   console.log("error ocured",error.message);
        res.status(400).json({
            message : "error occured to  find user",
            error : error.message
        })
    }
}

     export const postUser=(req,res)=>{
        try {
            const {fullname ,password,phone,email}=req.body 


    User.create({
        email : email,
        phone : "9823453850",
        password : password,
        fullname : fullname

    })
     res.json({
        message :"user created successfully",
        people : {
            name: "ramesh",
            address :"dhankuta"
        }

     })
    }catch (error){
   console.log("error ocured",error.message);
        res.status(400).json({
            message : "error occured to  find user",
            error : error.message
        })
    }
}
