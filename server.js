import express from 'express';
import cors from 'cors';
import passport from 'passport';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';
import './config/passport.js';
import authRoutes from './routes/authRoutes.js';
import { authenticate } from './middleware/authMiddleware.js';
import serviceRoutes from "./routes/serviceRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, '../.env') });

// Connect to MongoDB
connectDB();

const app = express();

// CORS config
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));

// Body parser
app.use(express.json());

// Initialize Passport
app.use(passport.initialize());

// API Routes
app.use('/api/auth', authRoutes);
app.use("/api/services",serviceRoutes);

// Protected route example
app.get('/api/protected', authenticate, (req, res) => {
  res.json({
    message: 'Protected content: Access granted',
    user: req.user,
  });
});

// Server start
const PORT = process.env.PORT || 8500;
app.listen(PORT, () => {
  console.log( `Server running on port ${PORT}`);
});