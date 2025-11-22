import express from 'express';
import helmet from 'helmet';
import cors from "cors";
import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth.js'
import dotenv from 'dotenv';

dotenv.config();

const app = express();

//Middleware
app.use(helmet())
app.use(express.json())
app.use(cookieParser())

//Know the shit
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true, // allow cookies to be sent
  })
);

app.use('/api/auth', authRoutes);

import { requireAuth, type AuthRequest } from './middlewares/authMiddleware.js';
app.get('/api/home', requireAuth, (req: AuthRequest,res) =>{
     res.json({ message: `Welcome ${req.user?.username}! This is the protected home route.` });
})

export default app;