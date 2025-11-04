import express, { type Request, type Response, type Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import { Client } from '@notionhq/client';
import { globalErrorHandler } from '@/middleware/errorHandler.js';
import { getConfig } from '@/config/index.js';
import caRoutes from '@/routes/ca.route.js';

// Load configuration
const config = getConfig();


// Create Express app
const app: Express = express();

// Initialize Notion client with proper typing
const notion = config.notion.isEnabled ? new Client({
  auth: config.notion.token,
}) : null;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// CORS configuration
app.use(cors({
  origin: config.server.allowedOrigins,
  credentials: true,
}));

// General middleware
app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: config.server.nodeEnv,
  });
});

// API Routes
app.use(caRoutes); // Use CA calculation routes

app.get('/api/v1/status', async (_req: Request, res: Response) => {
  try {
    if (!notion || !config.notion.isEnabled) {
      return res.status(200).json({
        status: 'not_configured',
        message: 'Notion client is not configured',
        timestamp: new Date().toISOString(),
      });
    }

    // Test Notion connection
    const response = await notion.users.me({});

    return res.status(200).json({
      status: 'connected',
      notion_user: {
        id: response.id,
        name: response.name,
        type: response.type,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Notion connection error:', error);
    return res.status(500).json({
      error: 'Failed to connect to Notion',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// 404 handler
app.use('*', (req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.originalUrl} not found`,
    timestamp: new Date().toISOString(),
  });
});


// Global error handler
app.use(globalErrorHandler);

// Start server
if (process.env['NODE_ENV'] !== 'test') {
  app.listen(config.server.port, () => {
    console.log(`🚀 Server running on port ${config.server.port}`);
    console.log(`📝 Environment: ${process.env['NODE_ENV'] || 'development'}`);
    console.log(`🕐 Started at: ${new Date().toISOString()}`);
  });
}

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  process.exit(0);
});

export default app;
