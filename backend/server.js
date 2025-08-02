import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js'
import notesRoutes from './routes/noteRoutes.js'

const app = express();
const PORT = process.env.PORT || 5000
dotenv.config();

app.use(express.json());
app.use(cors());

app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);

mongoose.connect(process.env.MONGO_URL)
.then(()=> {
    app.listen(PORT, ()=> {
        console.log(`Server running at http://localhost:${PORT}`)
    })
})
.catch(err => console.log(err))