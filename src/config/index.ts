/**
 * Central configuration management
 */

import { ConfigValidationError } from '@/config/validation.js';
import { createServerConfig, type ServerConfig } from '@/config/server.js';
import { createNotionConfig, type NotionConfig } from '@/config/notion.js';

export interface AppConfig {
  server: ServerConfig;
  notion: NotionConfig;
}

let _config: AppConfig | null = null;

export function createConfig(): AppConfig {
  try {
    return {
      server: createServerConfig(),
      notion: createNotionConfig(),
    };
  } catch (error) {
    if (error instanceof ConfigValidationError) {
      console.error('❌ Configuration Error:', error.message);
      console.error('Please check your environment variables and try again.');
      process.exit(1);
    }
    throw error;
  }
}

export function getConfig(): AppConfig {
  if (!_config) {
    _config = createConfig();
  }
  return _config;
}

export function resetConfig(): void {
  _config = null;
}

// Export individual config creators for testing
export { createServerConfig, createNotionConfig};

// Export types
export type { ServerConfig, NotionConfig };