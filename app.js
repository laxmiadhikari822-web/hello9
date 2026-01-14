import express from 'express'
import connectDb from './config/Db.js'

import userRoute from './routes/userRoute.js'
import authRoute from './routes/authRoute.js'
import productRoute from './routes/productRoute.js'
import categoryRoute from './routes/categoryRoute.js'

import cors from 'cors'
import { orderRoute } from './routes/orderRoute.js'
// import{configDotenv} from 'dotenv'



const app =express()


    app.use(cors({
  origin: "http://localhost:5173", // Vite
  credentials: true
}))
app.use(express.json())
connectDb()

app.use ('/auth',authRoute)
app.use ('/product',productRoute)
app.use('/category',categoryRoute)
app.use('/order',orderRoute)

// app.get('/',async(req,res)=>{
//     try {
//       const result = await  User.find()
//           res.status(200).json({
//             message : "User Found successfully",
//             data : result
//         })

//     } catch (error) {
//          console.log("error ocured",error.message);
//         res.status(400).json({
//             message : "error occured to Get all  user",
//             error : error.message
//         }) 
//     }
// })
// app.get('/:id',async(req,res)=>{

//     try{
//         const userId = req.params.id
//         const result= await User.findById(userId)
//          res.status(200).json({
//             message : "hello",
//             data : result
//          })

//     }


//  catch (error){
//    console.log("error ocured",error.message);
//         res.status(400).json({
//             message : "error occured to  find user",
//             error : error.message
//         })
//     }
// })







// app.put('/:id',async(req,res)=>{

//     try{
//         const id = req.params.id
//         const{email, fullname, password,phone}= req.body
//         const result= await User.findByIdAndUpdate(id,{
//             fullname: fullname,
//             email: email,
//             phone: phone,
//             password: password
//         },{new:true})
//          res.status(200).json({
//             message : "updated successfully",
//             data : result
//          })
//         }
    



//  catch (error){
//    console.log("error ocured",error.message);
//         res.status(400).json({
//             message : "error occured to  find user",
//             error : error.message
//         })
//     }
// })
// app.get ('/user/:id',async(req,res)=>{
//     try {
//         const id=   req.params.id
//         const uttu = await User.find({email:id})
//         res.json({
//             message:"successfull",
//             data:uttu
//         })
        
        
//     } catch (error) {

//            console.log("error ocured",error.message);
//         res.status(400).json({
//             message : "error occured to  find user",
//             error : error.message
//         })
//     }
//     })
    

// app.use('/wow',userRoute)
// app.use('/auth',productRoute)





app.listen (3700,()=>{
    console.log ("server is running");

})







