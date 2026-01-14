import Product from "../models/product.js"

export const createProduct =async (req,res)=>{
    try {
        console.log(req.file);
        const image=req.file.path
        // return res.status(200).json({message:"image sent"})
        const {name , brand,description ,price,}=req.body 
        const data =await Product.create({name , brand,description ,price,image})
        return res.status(200).json({message:"product create successfully",data})
    } catch (error) {
                return res.status(200).json({message:"product failed to create ",error:error.message})

        
    }
}
export const getProduct=async(req,res)=>{
    try{
        
        const data= await Product.find().populate("category")




        res.status(200).json({
            message:"Here products:",
            result:data
        })

    }catch(error){
        console.log("Cannot get the product")
        return res.status(400).json({
            message:"Error  Occured!!",
            error:error.message
        })

    }
}

export const getProductById = async (req, res) => {
    try {
        const id = req.params.id
          const {name , brand ,price,}=req.body 

        const product = await Product.findById(id,{
            name:name,
            brand:brand,
            price:price,
        }, {new:true})

        res.status(200).json({
            message: "Products fetched by id successfully",
            data: product
        });


    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch product by id",
            error: error.message
        });

    }
}




export const updateProduct=async(req,res)=>{
    try{
        const id =req.params.id

        //   const image=req.file.path
        const result= await Product.findByIdAndUpdate(id,{new:true})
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


export const deleteProduct=async(req,res)=>{
    try{
        const id=req.params.id
        const result=await Productroduct.findByIdAndDelete(id)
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