import app from "./app/app.js";
import connectDB from "./config/db.js";

await connectDB();

app.listen(process.env.PORT, () => {
    console.log(`server running on ${process.env.PORT}...`)
})