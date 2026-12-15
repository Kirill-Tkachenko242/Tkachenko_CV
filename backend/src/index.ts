import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.set('trust proxy', 1);

app.use(helmet());
app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || '*',
  methods: ['GET', 'POST'],
}));
app.use(express.json({ limit: '16kb' }));

const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many AI requests from this IP. Please try again in 15 minutes.' },
});

app.use('/api/match', aiLimiter);
app.use('/api/terminal', aiLimiter);
app.use('/api', apiRoutes);

async function startServer() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://mongo:27017/tkachenko_cv';
  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection warning (continuing without DB persistence):', err);
  }

  app.listen(PORT, () => {
    console.log(`Backend API running on port ${PORT}`);
  });
}

startServer();
