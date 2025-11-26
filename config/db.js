import mongoose from "mongoose";
const connectDb =async()=>{
    try{
  
     await mongoose.connect('mongodb+srv://laxmiadhikari:laxmi@cluster0.b76jsgj.mongodb.net/?appName=Cluster0')
       console.log('Database connected successfully');
    }
    catch(error){
        console.log('Connection Failed');

    }
}
const sum=()=>{
    console.log("Hello sum");
}
export {sum}


export default connectDb