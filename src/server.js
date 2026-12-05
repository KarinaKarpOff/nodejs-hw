// src/server.js
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import { errors } from 'celebrate';
import { connectMongoDB } from './db/connectMongoDB.js';
import notesRoutes from './routes/notesRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { logger } from './middleware/logger.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';
import userRoutes from './routes/userRoutes.js';

const PORT = process.env.PORT || 3000;

export const setupServer = async () => {
  // Спочатку підключаємося до бази даних, а потім запускаємо сервер
  await connectMongoDB();

  const app = express();

  // Middleware
  app.use(logger);
  app.use(express.json());
  app.use(cors());
  app.use(cookieParser()); // Додаємо парсер кукі, щоб читати req.cookies

  // Маршрути
  app.use(authRoutes);
  app.use(notesRoutes);
  app.use(userRoutes);

  app.use(errors());

  // Обробка неіснуючих маршрутів (404)
  app.use(notFoundHandler);

  // Глобальний обробник помилок (повинен бути останнім!)
  app.use(errorHandler);

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

setupServer();
