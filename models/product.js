
import mongoose from "mongoose";
 const Product =mongoose.model('Product',new mongoose.Schema({

    name : {type: String,required:true},
    price: {type:Number,required:true},
    brand :{type :String,required:true},
    category:{type:String},
    description :{ type:String ,required:true},
    image:{type:String,required:true}
 },{
    timestamps:true,
 }
 ))

 export default Product

