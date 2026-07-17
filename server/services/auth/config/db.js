import mongoose from "mongoose";

const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("DataBase is connected !!");
    }catch(error){
        console.log("Database Connection Error : " + error);
    }
}

export default connectDB