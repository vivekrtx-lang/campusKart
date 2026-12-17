import mongoose from "mongoose";

// const connectDb=new Promise((resolve,reject)=>{
//     resolve();
// })
// connectDb.then(function(){
//     const connectionInstance =  mongoose.connect(process.env.MONGODB_URI);
//     console.log(`MongoDB connected! DB Host: ${connectionInstance.connection.host}`);
// }).catch((error)=>{
//     console.error("MongoDB connection FAILED:", error.message);
//     process.exit(1);
// });

const connectDb=async function(){
    try{
        const connect=await mongoose.connect(process.env.MONGO_URI)
        console.log(`MongoDB connected! DB Host: ${connect.connection.host}`);
    }
    catch(err){
        console.log("MongoDB connection failed",err.message);
        process.exit(1);
    }
}

export default connectDb;
