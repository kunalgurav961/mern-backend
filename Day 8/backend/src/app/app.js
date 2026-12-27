import express from "express";
import authRoutes from "../routes/auth.routes.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json())
app.use(cookieParser())

app.use('/api/auth', authRoutes)


app.get("/api", (req, res) => {
    res.send("Hello World");
});

export default app;
