/**
 * Server configuration
 */

import { validateEnv, validatePort, validateOrigins } from '@/config/validation.js';

export interface ServerConfig {
  port: number;
  nodeEnv: string;
  allowedOrigins: string[];
  isDevelopment: boolean;
  isProduction: boolean;
  isTest: boolean;
}

export function createServerConfig(): ServerConfig {
  const port = validateEnv({
    name: 'PORT',
    type: 'number',
    default: 3000,
    validator: validatePort,
  });

  const nodeEnv = validateEnv({
    name: 'NODE_ENV',
    type: 'string',
    default: 'development',
  });

  const allowedOrigins = validateEnv({
    name: 'ALLOWED_ORIGINS',
    type: 'array',
    default: ['http://localhost:3000'],
    validator: validateOrigins,
  });

  return {
    port,
    nodeEnv,
    allowedOrigins,
    isDevelopment: nodeEnv === 'development',
    isProduction: nodeEnv === 'production',
    isTest: nodeEnv === 'test',
  };
}