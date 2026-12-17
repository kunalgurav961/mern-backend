import 'dotenv/config'
import mongoose from "mongoose";

const connectDB = async function () {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected To db!")
    } catch (error) {
        console.log(error.message)
    }
}

export default connectDB;