# GEMINI.md

## Project Overview

This project is a Node.js backend application built with Express.js and TypeScript. Its primary purpose is to calculate and manage "Chiffre d'Affaires" (CA) and integrate with the Notion API for data persistence.

The application uses a modern setup with strict TypeScript configuration, security middleware (Helmet, CORS), and professional development tooling (ESLint, Jest).

## Building and Running

### Key Commands

*   **Development:** To start the development server with hot reloading, run:
    ```bash
    npm run dev
    ```

*   **Building:** To compile the TypeScript code to JavaScript, run:
    ```bash
    npm run build
    ```

*   **Starting:** To start the production server (after building), run:
    ```bash
    npm start
    ```

*   **Testing:** To run the test suite, use:
    ```bash
    npm run test
    ```

*   **Linting:** To check the code for style and errors, run:
    ```bash
    npm run lint
    ```

### Environment Variables

The application requires a `.env` file for configuration. You can copy the example file and fill in your details:

```bash
cp .env.example .env
```

The following variables need to be set:

*   `NOTION_TOKEN`: Your Notion API token.
*   `NOTION_DATABASE_ID`: The ID of your Notion database.
*   `ALLOWED_ORIGINS`: A comma-separated list of allowed origins for CORS.

## Development Conventions

*   **TypeScript:** The project follows a strict TypeScript configuration, so strong typing is enforced.
*   **Linting:** ESLint is used to maintain a consistent code style.
*   **Testing:** Jest is used for unit and integration testing.
*   **API:** The API is versioned under `/api/v1`.
*   **Error Handling:** The application has a global error handler and a 404 handler for unknown routes.
