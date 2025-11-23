import express from 'express';
import connectDb from './config/db.js';
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser';
import cors from 'cors';
import productRoute from './routes/productRoute.js'


const app=express();
dotenv.config()

connectDb()

app.use(express.json());
app.use(cookieParser());
app.use(cors())



app.use('/api/product/',productRoute)




const port=5000;
app.listen(port,()=>console.log(`server is running in the port ${port}`))