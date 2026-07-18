import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js';

dotenv.config();
const PORT = process.env.PORT || 3002;

const app = express();
app.use(express.json());


app.get('/', (req, res)=>{
    res.json({message: "hello from agent"})
})


app.listen(PORT, ()=>{
    console.log(`services Agent is running on port ${PORT}`);
    connectDB();
})

