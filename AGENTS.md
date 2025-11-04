# AGENTS.md

## Build/Lint/Test Commands
- `npm run dev`: Start development server with hot reload
- `npm run build`: Compile TypeScript to JavaScript
- `npm run lint`: Run ESLint with TypeScript rules
- `npm run lint:fix`: Auto-fix ESLint issues
- `npm run type-check`: Type check without emitting files
- `npm run test`: Run Jest tests
- `npm run test:watch`: Run tests in watch mode
- `npm run test:coverage`: Generate coverage report

## Code Style Guidelines
- **Imports**: Use named imports, group by source (built-in, external, internal)
- **Formatting**: 2-space indentation, semicolons required
- **Types**: Use TypeScript interfaces for complex types, avoid `any`
- **Naming**: camelCase for variables/functions, PascalCase for classes/interfaces
- **Error Handling**: Use try/catch with proper error typing, global error handler
- **Security**: Use helmet for security headers, validate all inputs
- **Testing**: Use Jest for unit tests, Supertest for API tests
- **Documentation**: Use JSDoc for public APIs, keep comments concise

## Project Structure
- `src/`: Main application code
- `src/config/`: Configuration files
- `src/controllers/`: Business logic
- `src/middleware/`: Error handling
- `src/routes/`: API route definitions
- `tests/`: Test files (not yet created)

## Environment Variables
- `NOTION_TOKEN`: Notion API token
- `NOTION_DATABASE_ID`: Target database ID
- `ALLOWED_ORIGINS`: CORS configuration
- `SAVE_TO_NOTION`: Enable/disable Notion persistence