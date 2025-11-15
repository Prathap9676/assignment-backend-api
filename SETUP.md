# Quick Setup Guide

## Prerequisites

Make sure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
  - Or use MongoDB Atlas (cloud) - [Sign up](https://www.mongodb.com/cloud/atlas)

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/assignment_db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

**Important:** Change `JWT_SECRET` to a strong, random string in production!

### 3. Start MongoDB

**Windows:**
```bash
net start MongoDB
```

**macOS (using Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

**Or use MongoDB Atlas:**
- Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Get your connection string
- Update `MONGODB_URI` in `.env` file

### 4. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

You should see:
```
MongoDB connected successfully
Server is running on port 3000
```

### 5. Test the API

**Health Check:**
```bash
curl http://localhost:3000/health
```

**Register a User:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm run test:watch
```

**Note:** Tests require MongoDB to be running. They use a separate test database.

## Troubleshooting

### MongoDB Connection Error

- Make sure MongoDB is running
- Check your `MONGODB_URI` in `.env`
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use

Change the `PORT` in `.env` file to a different port (e.g., 3001)

### Module Not Found Errors

Run `npm install` again to ensure all dependencies are installed

## Project Structure

```
assignment-project/
├── src/
│   ├── controllers/    # Business logic
│   ├── middleware/     # Auth & validation
│   ├── models/         # Database models
│   ├── routes/         # API routes
│   ├── tests/          # Test files
│   ├── utils/          # Helper functions
│   └── server.js       # Entry point
├── .gitignore
├── jest.config.js
├── package.json
├── README.md
├── API_DOCUMENTATION.md
└── SETUP.md
```

## Next Steps

1. Read the [README.md](README.md) for detailed information
2. Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API endpoints
3. Explore the codebase in the `src/` directory
4. Run tests to verify everything works

## Production Deployment

Before deploying to production:

1. Set `NODE_ENV=production` in `.env`
2. Use a strong `JWT_SECRET`
3. Configure proper CORS origins
4. Use a production MongoDB instance (MongoDB Atlas recommended)
5. Set up proper logging and monitoring
6. Consider adding rate limiting
7. Use environment variables for all sensitive data

