import express from 'express';
import helmet from 'helmet';
import authRoutes from './routes/authRoutes.js';
import applicationRoutes from './routes/applicationRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

export const app = express();
app.use(helmet(), express.json({ limit: '20kb' }));
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);
app.use(errorHandler);