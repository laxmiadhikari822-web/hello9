import mongoose from "mongoose";



const User =  mongoose.model('User',new mongoose.Schema({

    fullname : {type: String},
    email : {type: String ,unique:true ,required : true},
    password : {type : String},
    phone :  {type : String},
    isVerified:{ type:Boolean, default:false},
    role : {type:String,enum :['ADMIN','USER'],default:'USER'}

 }))


 export default User;