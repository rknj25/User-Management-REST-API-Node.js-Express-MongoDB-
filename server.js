import express from 'express';
import dotenv from 'dotenv';
import dbconnect from './config/db.js'
import router from './routes/userRoute.js';

const app=express();
dotenv.config();
dbconnect();

app.use(express.json());
app.use('/api',router)
app.listen(process.env.PORT,()=>{
    console.log("server started..");
    
})