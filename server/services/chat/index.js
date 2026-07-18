import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js';
import router from './routes/chat.routes.js';

dotenv.config();
const PORT = process.env.PORT || 3002;

const app = express();
app.use(express.json());

app.use('/', router)

app.get('/', (req, res)=>{
    res.json({message: "hello from chat"})
})


app.listen(PORT, ()=>{
    console.log(`services chat is running on port ${PORT}`);
    connectDB();
})

