# FSD Final Exam — Backend

A reusable Full Stack Development backend starter built with Node.js, Express.js, and MongoDB. Designed for CRUD-based applications and practical examination projects.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Zod Validation
- Vitest
- Supertest

## Features

- Modular backend architecture
- RESTful API development
- MongoDB database integration
- CRUD operations
- User registration and login
- Password hashing with bcrypt
- JWT authentication
- Role-based authorization
- Request validation using Zod
- Centralized error handling
- Search functionality
- Server-side pagination
- Sorting
- Automated API tests
- GitHub Actions CI pipeline

## Project Structure

```text
backend/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   ├── config/
│   ├── constants/
│   ├── middlewares/
│   ├── modules/
│   │   ├── auth/
│   │   └── records/
│   ├── tests/
│   │   ├── unit/
│   │   └── integration/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone YOUR_BACKEND_REPOSITORY_URL
cd backend
```

Install dependencies:

```bash
npm install
```

Create an environment file:

```bash
cp .env.example .env
```

Configure the environment variables:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=1d
```

## Run the Application

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

Health endpoint:

```text
GET http://localhost:5000/api/v1/health
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/auth/register | Register user |
| POST | /api/v1/auth/login | Login user |

### Records

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/records | Create record |
| GET | /api/v1/records | Get records |
| GET | /api/v1/records/:id | Get single record |
| PUT | /api/v1/records/:id | Update record |
| DELETE | /api/v1/records/:id | Delete record |

### Query Parameters

```text
/api/v1/records?page=1&limit=10
/api/v1/records?search=student
/api/v1/records?sortBy=title&order=asc
```

### Authentication Header

Protected endpoints require:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Testing

Run automated tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run test coverage:

```bash
npm run test:coverage
```

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| NODE_ENV | Application environment |
| CLIENT_URL | Frontend origin |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | JWT signing secret |
| JWT_EXPIRES_IN | Token expiration |

## Security

- Passwords are hashed using bcrypt.
- JWT tokens protect private endpoints.
- Role-based authorization controls administrative operations.
- Zod validates incoming request data.
- Helmet provides HTTP security headers.
- Express rate limiting limits API requests.
- Environment secrets are excluded from Git.

## License

This project is developed for educational and examination purposes.