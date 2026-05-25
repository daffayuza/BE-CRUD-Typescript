import express from 'express';
import { errorMiddleware } from '../middleware/error-middleware';
import { apiRouter } from '../router/api';
import { publicRouter } from '../router/public-api';

export const web = express();
web.use(express.json());
web.use(publicRouter);
web.use(apiRouter);
web.use(errorMiddleware);
