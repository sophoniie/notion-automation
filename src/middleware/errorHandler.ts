import { type Request, type Response, type NextFunction } from 'express';
import { getConfig } from '../config/index.js';

const config = getConfig();

export const globalErrorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  console.error('Unhandled error:', error);

  return res.status(500).json({
    error: 'Internal Server Error',
    message: config.server.isDevelopment
      ? error.message
      : 'Something went wrong',
    timestamp: new Date().toISOString(),
    ...(config.server.isDevelopment && { stack: error.stack }),
  });
};
