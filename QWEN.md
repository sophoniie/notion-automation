# CA Auto - Notion Integration API

## Project Overview

CA Auto is a modern Node.js backend application built with Express.js v5 and TypeScript for calculating and managing CA (Chiffre d'Affaires) with Notion integration. The application provides a REST API that handles CA calculations and can optionally persist data to Notion databases.

### Key Technologies & Features

- **Express.js v5** with TypeScript ES2022 support
- **Strict TypeScript configuration** with comprehensive type checking
- **Modern security middleware** (Helmet, CORS, compression)
- **Notion API integration** for data persistence using `@notionhq/client`
- **Professional development setup** with ESLint, Jest, and modern tooling
- **Environment-based configuration** with dotenv and comprehensive validation
- **Graceful error handling** and logging with Morgan
- **Health check endpoints** for monitoring
- **Configurable through environment variables** with runtime validation

### Project Architecture

The application follows a modular architecture with the following key components:

- **Configuration Management** (`src/config/`) - Type-safe environment variable validation
- **Express Middleware** - Security, logging, parsing, and error handling
- **API Routes** - REST endpoints for CA calculation and health checks
- **Controllers** - Business logic for handling API requests
- **Middleware** - Cross-cutting concerns like error handling

## Project Structure

```
├── src/
│   ├── index.ts           # Main application entry point
│   ├── config/            # Configuration management
│   │   ├── index.ts       # Main configuration export
│   │   ├── server.ts      # Server settings
│   │   ├── notion.ts      # Notion API configuration
│   │   └── validation.ts  # Environment variable validation
│   ├── controllers/       # Business logic (e.g., CA calculation)
│   ├── middleware/        # Cross-cutting concerns (e.g., error handling)
│   ├── routes/            # API route definitions (e.g., CA routes)
├── dist/                  # Compiled JavaScript output
├── .env.example          # Environment variables template
├── .eslintrc.json        # ESLint configuration
├── tsconfig.json         # TypeScript configuration
├── package.json          # Dependencies and scripts
└── README.md             # Project documentation
```

## Building and Running

### Prerequisites
- Node.js >= 22.4.0
- npm >= 9.0.0
- Notion account with API access

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy environment configuration:
   ```bash
   cp .env.example .env
   ```

3. Configure your environment variables in `.env`:
   - `NOTION_TOKEN`: Your Notion API token
   - `GPA_DATABASE_ID`: Your Notion database ID for GPA data
   - `CA_PAGE_ID`: Your Notion page ID for CA data
   - `ALLOWED_ORIGINS`: Comma-separated list of allowed origins

### Available Scripts

#### Development
- `npm run dev` - Start development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm run build:watch` - Watch mode for compilation
- `npm run clean` - Remove dist directory

#### Code Quality
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run type-check` - Type check without emitting files

#### Testing
- `npm run test` - Run Jest tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report

#### Production
- `npm start` - Start production server (expects compiled code in `dist/`)
- `npm run precommit` - Run linting and type checking

### Running the Application

1. **Development Server**:
   ```bash
   npm run dev
   ```

2. **Production Build and Run**:
   ```bash
   npm run build
   npm start
   ```

## API Endpoints

### Health Check
- `GET /health` - Application health status

### API Routes
- `GET /api/v1/status` - Test Notion connection
- `POST /api/v1/calculate` - Perform CA calculation

## Configuration System

The application uses a clean, type-safe configuration system located in `src/config/`. All environment variables are validated at startup with clear error messages.

### Server Configuration
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development/production/test)
- `ALLOWED_ORIGINS` - Comma-separated CORS origins

### Notion Integration
- `NOTION_TOKEN` - Your Notion API integration token
- `GPA_DATABASE_ID` - Target database ID for GPA operations
- `CA_PAGE_ID` - Target page ID for CA operations
- `SAVE_TO_NOTION` - Enable/disable automatic saving (true/false)

The configuration system provides:
- **Type Safety**: Full TypeScript interfaces for all environment variables
- **Runtime Validation**: Validates all required variables on startup
- **Clear Errors**: Descriptive error messages for missing/invalid variables
- **Default Values**: Sensible defaults for optional configuration
- **Environment Detection**: Automatic handling of development/production/test modes

## Development Conventions

- **Strict TypeScript** with comprehensive type checking
- **Modern ES2022+** features and syntax
- **Consistent error handling** with proper HTTP status codes
- **Security-first** approach with middleware protection
- **Environment-based** configuration management
- **Comprehensive logging** and monitoring
- **Code formatting** with ESLint and TypeScript best practices

## Security Features

- **Helmet**: Security headers and CSP configuration
- **CORS**: Configurable cross-origin resource sharing
- **Compression**: Gzip compression for responses
- **Input validation**: Request body validation and sanitization
- **Content Security Policy**: Restrict sources for content, scripts, and styles

## Testing

The project is configured with Jest for testing:
- Unit tests for business logic
- Integration tests for API endpoints
- Coverage reporting
- Watch mode for development

## Deployment

The application is production-ready with:
- **Graceful shutdown** handling
- **Environment-specific** configurations
- **Optimized builds** with TypeScript compilation
- **Health checks** for monitoring systems
- **Comprehensive error handling** with detailed logging in development mode

## Code Quality Tools

- **ESLint**: Static code analysis with TypeScript-specific rules
- **TypeScript**: Strict type checking and compilation
- **Prettier**: (if configured) - Code formatting consistency
- **Jest**: Testing framework with coverage reporting

## Notable Features

- The application gracefully handles Notion integration, with fallbacks when the Notion API is not properly configured
- Comprehensive middleware stack for security, logging, and request processing
- Type-safe configuration system with validation
- Error handling at both the application and global level
- Support for graceful shutdown to handle process termination properly
- Development workflow with hot reload and comprehensive tooling

## Known Issues

- The main `index.ts` file has a reference to an undefined `PORT` variable that should use `config.server.port` instead
- Some controller files have missing imports that need to be added for proper type checking