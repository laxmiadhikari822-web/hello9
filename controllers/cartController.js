import cart from '../models/cartModel.js';
export const createCart=async(req,res)=>{
    try{
        const {userId,products}=req.body

        const data= await cart.create({
            user:userId,
            products:products,      
            totalPrice:totalPrice
        })
         return res.status(200).json({
            message:"Cart Created SuccessFully!!",
            result:data
        })  
    }catch(error){
            console.log("error occured to create cart", error.message);
         return res.status(400).json({
            message:"Failed to create cart",
            error:error.message
        })  
    }   

}
     

        
        