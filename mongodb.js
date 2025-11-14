import mongoose from "mongoose";

const connectDB= async()=>{
    mongoose.connection.on("connected", ()=>{
        console.log("Connected to the mongodb server");
    }) 
    
    await mongoose.connect('mongodb://127.0.0.1:27017/dbpractice')
}

export default connectDB