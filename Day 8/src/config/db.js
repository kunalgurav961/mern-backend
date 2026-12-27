import mongoose from 'mongoose'
import config from '../config/config.js'
const connectDB = async () => {
    try {
        await mongoose.connect(config.MONGO_URI);
        console.log('db connected!')
    } catch (err) {
        console.log(err.message)
    }
}
export default connectDB