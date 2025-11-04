/**
 * Notion API configuration
 */

import { validateEnv } from '@/config/validation.js';

export interface NotionConfig {
  token: string;
  gpaDatabaseId: string;
  caPageId: string;
  isEnabled: boolean;
  saveToNotion: boolean;
}

export function createNotionConfig(): NotionConfig {
  const token = validateEnv({
    name: 'NOTION_TOKEN',
    type: 'string',
    required: false,
  });

  const gpaDatabaseId = validateEnv({
    name: 'GPA_DATABASE_ID',
    type: 'string',
    required: false,
  });

  const caPageId = validateEnv({
    name: 'CA_PAGE_ID',
    type: 'string',
    default: false,
  });

  const saveToNotion = validateEnv({
    name: 'SAVE_TO_NOTION',
    type: 'boolean',
    default: true,
  });

  const isEnabled = Boolean(token && gpaDatabaseId && caPageId);

  if (!isEnabled) {
    console.warn('⚠️ NOTION_TOKEN or GPA_DATABASE_ID or CA_PAGE_ID is missing');
  }

  return {
    token: token || '',
    gpaDatabaseId: gpaDatabaseId || '',
    caPageId: caPageId || '',
    isEnabled,
    saveToNotion,
  };
}