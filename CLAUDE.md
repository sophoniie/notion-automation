# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

CA Auto is a Node.js Express API for calculating CA (Chiffre d'Affaires) with Notion integration. It's built with TypeScript, Express.js v5, and follows modern development practices with strict type checking and security middleware.

## Development Commands

### Core Development
- `npm run dev` - Start development server with hot reload using tsx
- `npm run build` - Compile TypeScript to JavaScript
- `npm run build:watch` - Watch mode for TypeScript compilation
- `npm run clean` - Remove dist directory
- `npm start` - Start production server from dist/

### Code Quality
- `npm run lint` - Run ESLint with TypeScript rules
- `npm run lint:fix` - Auto-fix ESLint issues
- `npm run type-check` - Type check without emitting files (useful before commits)
- `npm run precommit` - Run both linting and type checking

### Testing
- `npm run test` - Run Jest tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate coverage report

## Architecture & Structure

### Core Application
- Single entry point: `src/index.ts` - Express app with Notion integration
- All code is in one file currently (simple API structure)
- Uses ES2022 with NodeNext modules
- Production-ready with security middleware (helmet, cors, compression)

### Key Components
- **Express App**: Configured with security middleware, CORS, compression, Morgan logging
- **Notion Client**: Integrated for data persistence with conditional saving
- **Environment Config**: Uses dotenv with proper TypeScript interfaces
- **Error Handling**: Global error handler with development vs production behavior

### API Endpoints
- `GET /health` - Health check with status, uptime, environment info
- `GET /api/v1/status` - Test Notion connection and return user info
- `POST /api/v1/calculate` - CA calculation endpoint (placeholder implementation)

### Environment Variables
Required for full functionality:
- `NOTION_TOKEN` - Notion API token
- `NOTION_DATABASE_ID` - Target database for saving calculations
- `ALLOWED_ORIGINS` - CORS configuration (comma-separated)
- `SAVE_TO_NOTION` - Boolean flag to enable/disable Notion persistence

## TypeScript Configuration

Uses strict TypeScript configuration with:
- Target: ES2022, Module: NodeNext
- All strict options enabled (`strict: true`)
- Modern features: `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`
- Professional setup with source maps and declarations

## Security Features

- Helmet with custom CSP configuration
- Configurable CORS with credential support
- Input validation and size limits (10mb)
- Error message sanitization for production

## Development Notes

- The codebase is currently minimal with a single `src/index.ts` file
- Jest is configured but no test files exist yet
- Uses pnpm (lockfile present) but npm commands work
- Graceful shutdown handling for SIGTERM/SIGINT
- Development vs production error handling differences