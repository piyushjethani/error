import express from 'express';
import dotenv from 'dotenv';
import connectDB from './database/db.js';


dotenv.config();

const app = express();
app.use(express.json());
        

connectDB();
const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    
});

