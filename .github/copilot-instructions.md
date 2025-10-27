# AI Agent Instructions for Backend-stage-2

## Project Overview

This is a Node.js/Express.js backend application that handles country data operations with MySQL database integration via Knex.js. The system fetches country data from external APIs, enriches it with GDP calculations, and provides a RESTful interface for data access.

## Architecture & Core Components

### Main Components:

- `controllers/`: Houses business logic for country operations and data enrichment
- `services/`: External services integration (API fetching and image generation)
- `routes/`: RESTful API route definitions with standardized patterns
- `middlewares/`: Request processing and error handling middleware
- `db/`: Database configuration and schema migrations
- `utils/`: Helper functions including GDP calculations and error formatting

### Key Integration Points:

- MySQL Database (via Knex.js ORM) for country data persistence
- External APIs for country data and exchange rates (abstracted in `externalFetch.js`)
- Image processing for data visualization (`imageGenerator.js` with Canvas)

## Development Workflows

### Environment Setup

1. Install dependencies:

```bash
npm install
```

2. Copy `envexample.txt` to `.env` and configure:
   - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`: MySQL connection details
   - `PORT`: Server port (defaults to 3000)
   - `SUMMARY_IMAGE_PATH`: Location for generated visualizations

### Database Operations

- Run migrations: `npm run migrate`
- Database configuration is in `db/Knexfile.js`

### Running the Application

- Development: `npm start`
- The server starts at the port specified in environment variables

## Project-Specific Patterns

### Error Handling

- Centralized error handling through `middlewares/errorHandler.js`
- Error responses follow consistent structure

### API Request Validation

- Input validation using `middlewares/validateQuery.js`
- Validates query parameters before reaching controllers

### Service Layer Pattern

- External API calls abstracted in `services/externalFetch.js`
- Image processing logic isolated in `services/imageGenerator.js`

### Data Flow

1. Request → Route (`routes/countriesRoutes.js`)
2. Middleware validation
3. Controller logic (`controllers/countriesController.js`)
4. Service layer interactions
5. Response handling

## Maintenance Notes

- Keep dependencies updated (package.json)
- Monitor external API endpoints in services/externalFetch.js
- Follow established error handling patterns in new endpoints
