import { category } from "../models/category.js";




export const addCategory= async (req,res)=>{
    try{
        const{name,description}=req.body
        const data= await category.create({
            name:name,
            description:description
        })
         return res.status(200).json({
            message:"Category Added SuccessFully!!",
            result:data
        })

    }catch(error){
         console.log("error occured to add.category", error.message);
       return res.status(400).json({
            message:"Failed to add",
            error:error.message
        })

    }
}




export const getCategory=async(req,res)=>{
    try{
        
        const data= await category.find()


        res.status(200).json({
            message:"Category:",
            result:data
        })

    }catch(error){
        console.log("Cannot get the category")
        return res.status(400).json({
            message:"Error  Occured!!",
            error:error.message
        })

    }
}




export const updateCategory=async(req,res)=>{
    try{
        const id =req.params.id
        const result= await category.findByIdAndUpdate(id,{name,description},{new:true})
        return res.status(200).json({
            message:"Updated Successfully",
            data:result

        })

    }catch(error){
        return res.status(400).json({
            message:"Error to update",
            error:error.message
        })

    }
}


export const deleteCategory=async(req,res)=>{
    try{
        const id=req.params.id
        const result=await category.findByIdAndDelete(id)
        return res.status(200).json({
            message:"Deleted SuccessFully!!"
        })

    }catch(error){
        return res.status(400).json({
            message:"Cannot Delete",
            error:error.message
        })

    }
}