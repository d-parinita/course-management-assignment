import express from 'express'
import mongoose from 'mongoose';
import cors from 'cors'
import authRoutes from './routes/auth.js'
import courseRoutes from './routes/courses.js';
import dotenv from 'dotenv';
dotenv.config()

const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('DB Connected!'));

app.use('/api/auth', authRoutes)
app.use('/api/courses', courseRoutes);

const port = process.env.PORT || 8000

app.listen(port, () => {
    console.log(`Server started at ${port}`);    
})