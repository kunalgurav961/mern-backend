import 'dotenv/config'
import app from "./app/app.js";
import connectDB from './config/db.js';


await connectDB();

app.listen(process.env.PORT, () => {
    console.log(`server is running on port ${process.env.PORT}`)
})