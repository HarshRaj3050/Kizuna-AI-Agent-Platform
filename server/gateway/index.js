import express from "express";
import dotenv from 'dotenv'
import proxy from 'express-http-proxy'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { getCurrentUser } from "./controllers/user.controller.js";
import protect from "./middleware/auth.middleware.js";
import { proxWithHeader } from "./utils/proxyWithHeader.js";
import morgan from 'morgan'

dotenv.config();

const PORT = process.env.PORT || 3000;

const app = express();
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))

app.use(morgan("dev"))

app.use(cookieParser())

app.use('/api/auth', proxy(process.env.AUTH_SERVICE))

app.get('/api/me', protect, getCurrentUser)

app.use('/api/chat', protect, proxWithHeader(process.env.CHAT_SERVICE))

app.use('/api/agent', protect, proxy(process.env.AGENT_SERVICE))

app.get('/', (req, res)=>{
    res.json({message: "hello from gateway"})
})

app.listen(PORT, ()=>{
    console.log("Gatway is running on port " + PORT)
})