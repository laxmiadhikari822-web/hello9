import mongoose from "mongoose";

export const category=mongoose.model('category',new mongoose.Schema({
    name:{type:String},
    description:{type:String}},
    {
        timestamps:true
    }

))