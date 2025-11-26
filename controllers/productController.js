import Product from "../models/product.js"

export const createProduct =async (req,res)=>{
    try {
        const {name , brand,description ,price}=req.body
        const data =await Product.create({name , brand,description ,price})
        return res.status(200).json({message:"product create successfully",data})
    } catch (error) {
                return res.status(200).json({message:"product failed to create ",error:error.message})

        
    }
}
