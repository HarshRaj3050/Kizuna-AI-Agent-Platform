import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js';
import router from './routes/auth.route.js';
dotenv.config();
const PORT = process.env.PORT || 3001;

const app = express();
app.use(express.json());

app.use("/", router);

app.get('/', (req, res)=>{
    res.json({message: "hello from auth"})
})


app.listen(PORT, ()=>{
    console.log(`services auth is running on port ${PORT}`);
    connectDB();
})

