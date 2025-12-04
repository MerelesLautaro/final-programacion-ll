import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { errorHandler } from './app/middlewares/ErrorHandler.js';
import { authRouter } from './app/routes/auth/auth-routes.js';
import { notesRouter } from './app/routes/notes/notes-routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/notes',notesRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
