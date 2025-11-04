# CA Auto - Notion Integration API

A modern Node.js backend application built with Express.js v5 and TypeScript for calculating and managing CA (Chiffre d'Affaires) with Notion integration.

## 🚀 Features

- **Express.js v5** with TypeScript ES2022 support
- **Strict TypeScript configuration** with comprehensive type checking
- **Modern security middleware** (Helmet, CORS, compression)
- **Notion API integration** for data persistence
- **Professional development setup** with ESLint, Jest, and modern tooling
- **Environment-based configuration** with dotenv
- **Graceful error handling** and logging with Morgan
- **Health check endpoints** for monitoring

## 📋 Prerequisites

- Node.js >= 22.4.0
- npm >= 9.0.0
- Notion account with API access

## 🛠️ Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment configuration:
   ```bash
   cp .env.example .env
   ```

4. Configure your environment variables in `.env`:
   - `NOTION_TOKEN`: Your Notion API token
   - `NOTION_DATABASE_ID`: Your Notion database ID
   - `ALLOWED_ORIGINS`: Comma-separated list of allowed origins

## 🏗️ Project Structure

```
├── src/
│   ├── index.ts           # Main application entry point
│   └── config/            # Configuration management
│       ├── index.ts       # Main configuration export
│       ├── server.ts      # Server settings
│       ├── notion.ts      # Notion API configuration
│       ├── database.ts    # Database configuration
│       └── validation.ts  # Environment variable validation
├── dist/                  # Compiled JavaScript output
├── .env.example          # Environment variables template
├── .eslintrc.json        # ESLint configuration
├── tsconfig.json         # TypeScript configuration
├── package.json          # Dependencies and scripts
└── README.md             # This file
```

## 📜 Available Scripts

### Development
- `npm run dev` - Start development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm run build:watch` - Watch mode for compilation
- `npm run clean` - Remove dist directory

### Code Quality
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run type-check` - Type check without emitting files

### Testing
- `npm run test` - Run Jest tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report

### Production
- `npm start` - Start production server
- `npm run precommit` - Run linting and type checking

## 🔧 Configuration

### Environment Variables

The application uses a clean, type-safe configuration system located in `src/config/`. All environment variables are validated at startup with clear error messages.

#### Server Configuration
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development/production/test)
- `ALLOWED_ORIGINS` - Comma-separated CORS origins

#### Notion Integration
- `NOTION_TOKEN` - Your Notion API integration token
- `NOTION_DATABASE_ID` - Target database ID for operations
- `SAVE_TO_NOTION` - Enable/disable automatic saving (true/false)

#### Database (Future)
- `DATABASE_URL` - Database connection string
- `DATABASE_SSL` - Enable SSL connections
- `DATABASE_MAX_CONNECTIONS` - Connection pool size
- `DATABASE_CONNECTION_TIMEOUT` - Connection timeout in ms

### Configuration Features

- **Type Safety**: Full TypeScript interfaces for all environment variables
- **Runtime Validation**: Validates all required variables on startup
- **Clear Errors**: Descriptive error messages for missing/invalid variables
- **Default Values**: Sensible defaults for optional configuration
- **Environment Detection**: Automatic handling of development/production/test modes

### Usage in Code

```typescript
import { getConfig } from './config/index.js';

const config = getConfig();
const port = config.server.port;
const notionToken = config.notion.token;
const isProduction = config.server.isProduction;
```

### TypeScript Configuration

The project uses a strict TypeScript configuration with:
- **Target**: ES2022 for modern JavaScript features
- **Module**: ESNext for modern module system
- **Strict type checking** with all strict options enabled
- **Professional project structure** with proper include/exclude patterns
- **Path mapping** for clean imports
- **Source maps** for debugging

### ESLint Configuration

Professional ESLint setup with:
- TypeScript-specific rules
- Modern ES2022 features
- Consistent code formatting
- Best practices enforcement

### Security Features

- **Helmet**: Security headers and CSP configuration
- **CORS**: Configurable cross-origin resource sharing
- **Compression**: Gzip compression for responses
- **Input validation**: Request body validation and sanitization

## 🌐 API Endpoints

### Health Check
- `GET /health` - Application health status

### API Routes
- `GET /api/v1/status` - Test Notion connection
- `POST /api/v1/calculate` - Perform CA calculation


## 🏃‍♂️ Getting Started

1. **Start development server**:
   ```bash
   npm run dev
   ```

2. **Test the API**:
   ```bash
   curl http://localhost:3000/health
   ```

3. **Build for production**:
   ```bash
   npm run build
   npm start
   ```

## 🧪 Testing

The project is configured with Jest for testing:
- Unit tests for business logic
- Integration tests for API endpoints
- Coverage reporting
- Watch mode for development

## 📝 Code Standards

This project follows professional Node.js backend development standards:
- **Strict TypeScript** with comprehensive type checking
- **Modern ES2022+** features and syntax
- **Consistent error handling** with proper HTTP status codes
- **Security-first** approach with middleware protection
- **Environment-based** configuration management
- **Comprehensive logging** and monitoring

## 🔄 Deployment

The application is production-ready with:
- **Graceful shutdown** handling
- **Environment-specific** configurations
- **Optimized builds** with TypeScript compilation
- **Health checks** for monitoring systems

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

ISC License - See LICENSE file for details

## 🔗 Related Documentation

- [Express.js v5 Documentation](https://expressjs.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Notion API Documentation](https://developers.notion.com/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
