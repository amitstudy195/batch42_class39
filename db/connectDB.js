import mongoose from "mongoose";

const connectDB = async(DATABASE_URL) => {
    try {
        await mongoose.connect(DATABASE_URL);
        console.log("database is connected successfully");
        
    } catch (error) {
        console.log("error connecting the database");
        
    }
}

export default connectDB;