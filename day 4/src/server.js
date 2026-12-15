import 'dotenv/config'
import express from 'express'
import mongoose from "mongoose"

const app = express()

app.listen(process.env.PORT, async () => {

    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log(`mongodb connected!`)
    } catch (error) {
        console.error(error.message)
    }

    console.log(`server running on port ${process.env.PORT}...`)
})