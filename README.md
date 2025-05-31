# Design Patterns Learning Platform Backend

A NestJS-based backend service for a Design Patterns Learning Platform. This service provides APIs for managing design patterns, user progress, and learning materials.

## Features

- Design Patterns Management
  - CRUD operations for design patterns
  - Categorization (Creational, Structural, Behavioral)
  - Difficulty levels (Easy, Medium, Hard)
  - Code examples and explanations
  - Quizzes and exercises

- User Progress Tracking
  - Track completion of patterns
  - Track completed quizzes and examples
  - Achievement system

- Authentication & Authorization
  - JWT-based authentication
  - Role-based access control (Admin, User)

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (v7.0 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start MongoDB:
```bash
# On macOS with Homebrew
brew services start mongodb/brew/mongodb-community@7.0
```

4. Create a `.env` file in the root directory with the following variables:
```env
MONGODB_URI=mongodb://localhost:27017/design-patterns
JWT_SECRET=your_jwt_secret
```

## Running the Application

Development mode:
```bash
npm run start:dev
```

Production mode:
```bash
npm run build
npm run start:prod
```

## API Endpoints

### Design Patterns

- `GET /design-patterns` - Get all design patterns
- `GET /design-patterns/:id` - Get a specific design pattern
- `GET /design-patterns/category/:category` - Get patterns by category
- `POST /design-patterns` - Create a new design pattern (Admin only)
- `PATCH /design-patterns/:id` - Update a design pattern (Admin only)
- `DELETE /design-patterns/:id` - Delete a design pattern (Admin only)
- `POST /design-patterns/:id/examples` - Add an example (Admin only)
- `PATCH /design-patterns/:id/difficulty` - Update difficulty (Admin only)
- `POST /design-patterns/:id/quizzes` - Add a quiz (Admin only)

### User Progress

- `GET /progress/user/:userId` - Get user's progress
- `POST /progress` - Create progress entry
- `PATCH /progress/:id` - Update progress
- `POST /progress/:id/quizzes` - Add completed quiz
- `POST /progress/:id/examples` - Add completed example

### Authentication

- `POST /auth/login` - User login
- `POST /auth/register` - User registration

## Development

### Code Style

The project uses ESLint and Prettier for code formatting. Run the following commands:

```bash
# Lint check
npm run lint

# Format code
npm run format
```

### Testing

```bash
# Unit tests
npm run test

# e2e tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## License

MIT 