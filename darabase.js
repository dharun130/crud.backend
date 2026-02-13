import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connectioInstance = await mongoose.connectDB
        {process.env. mongodb_uri};
        console.log('\n MongoDB connected !!! DB HOST: 
           ${connectionInstance.connection.host}');
    } catch (error) {
        console.log("MongoDB connection failed", error);
        process.exit(1)
     }    
}

export default connectDB;