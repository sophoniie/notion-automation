
import { type Request, type Response } from 'express';
import { getConfig } from '../config/index.js';
import { Client } from '@notionhq/client';

// Load configuration
const config = getConfig();

// Initialize Notion client with proper typing
const notion = config.notion.isEnabled ? new Client({
  auth: config.notion.token,
}) : null;

export const calculateCa = async (req: Request, res: Response) => {
  try {
    const { data } = req.body;

    // Validate input
    if (!data || typeof data !== 'object') {
      return res.status(400).json({
        error: 'Invalid input',
        message: 'Data field is required and must be an object',
      });
    }

    // TODO: Implement your CA calculation logic here
    const result = {
      calculated_value: data,
      processed_at: new Date().toISOString(),
      calculation_type: 'ca_calculation',
    };

    // Optionally save to Notion
    if (config.notion.saveToNotion && notion && config.notion.isEnabled) {
      try {
        await notion.pages.create({
          parent: { database_id: config.notion.gpaDatabaseId },
          properties: {
            Name: {
              title: [
                {
                  text: {
                    content: `CA Calculation - ${new Date().toISOString()}`,
                  },
                },
              ],
            },
            Data: {
              rich_text: [
                {
                  text: {
                    content: JSON.stringify(data),
                  },
                },
              ],
            },
            Result: {
              rich_text: [
                {
                  text: {
                    content: JSON.stringify(result),
                  },
                },
              ],
            },
          },
        });
      } catch (notionError) {
        console.error('Failed to save to Notion:', notionError);
        // Continue with response even if Notion save fails
      }
    }

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Calculation error:', error);
    return res.status(500).json({
      error: 'Calculation failed',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};