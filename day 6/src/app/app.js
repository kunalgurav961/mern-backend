import 'dotenv/config'
import express from 'express'
import authRouter from '../auth/routes/auth.route.js'

const app = express()

// middleware
app.use(express.json())

// authroutes
app.use('/api/auth', authRouter)

export default app;