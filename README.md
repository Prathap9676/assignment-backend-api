# Backend API Assignment

A RESTful API built with Node.js, Express, and MongoDB for an Associate Backend Engineer position.

## Features

- **User Authentication**: Register, login, and JWT-based authentication
- **User Management**: CRUD operations for users with role-based access control
- **Post Management**: Create, read, update, and delete posts with publishing controls
- **Security**: Password hashing, JWT tokens, input validation, and role-based authorization
- **Error Handling**: Comprehensive error handling and validation
- **Testing**: Unit and integration tests with Jest

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs, helmet, CORS
- **Validation**: express-validator
- **Testing**: Jest, Supertest

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd assignment-project
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/assignment_db
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

4. Start MongoDB (if running locally):
```bash
# On Windows
net start MongoDB

# On macOS/Linux
sudo systemctl start mongod
```

5. Start the server:
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```
GET /api/auth/me
Authorization: Bearer <token>
```

### Users

#### Get All Users (Admin only)
```
GET /api/users?page=1&limit=10
Authorization: Bearer <token>
```

#### Get Single User
```
GET /api/users/:id
Authorization: Bearer <token>
```

#### Update User
```
PUT /api/users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "email": "updated@example.com"
}
```

#### Delete User (Admin only)
```
DELETE /api/users/:id
Authorization: Bearer <token>
```

### Posts

#### Get All Posts
```
GET /api/posts?page=1&limit=10
```

#### Get Single Post
```
GET /api/posts/:id
```

#### Create Post
```
POST /api/posts
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My First Post",
  "content": "This is the content of my post",
  "tags": ["tech", "programming"],
  "isPublished": true
}
```

#### Update Post
```
PUT /api/posts/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content"
}
```

#### Delete Post
```
DELETE /api/posts/:id
Authorization: Bearer <token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "msg": "Validation error",
      "param": "email"
    }
  ]
}
```

## Testing

Run tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm test -- --coverage
```

Run tests in watch mode:
```bash
npm run test:watch
```

## Project Structure

```
assignment-project/
├── src/
│   ├── controllers/      # Request handlers
│   │   ├── authController.js
│   │   ├── userController.js
│   │   └── postController.js
│   ├── middleware/       # Custom middleware
│   │   └── auth.js
│   ├── models/          # Database models
│   │   ├── User.js
│   │   └── Post.js
│   ├── routes/          # API routes
│   │   ├── auth.js
│   │   ├── users.js
│   │   └── posts.js
│   ├── tests/           # Test files
│   │   ├── auth.test.js
│   │   └── posts.test.js
│   ├── utils/           # Utility functions
│   │   └── generateToken.js
│   └── server.js        # Application entry point
├── .gitignore
├── jest.config.js
├── package.json
└── README.md
```

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Input validation and sanitization
- Helmet.js for security headers
- CORS configuration
- Role-based access control (RBAC)
- Protected routes with authentication middleware

## Error Handling

The API includes comprehensive error handling:
- Validation errors (400)
- Authentication errors (401)
- Authorization errors (403)
- Not found errors (404)
- Server errors (500)

## Database Models

### User Model
- name (String, required)
- email (String, required, unique)
- password (String, required, hashed)
- role (String: 'user' | 'admin', default: 'user')
- isActive (Boolean, default: true)
- timestamps (createdAt, updatedAt)

### Post Model
- title (String, required)
- content (String, required)
- author (ObjectId, reference to User)
- tags (Array of Strings)
- isPublished (Boolean, default: false)
- views (Number, default: 0)
- timestamps (createdAt, updatedAt)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| NODE_ENV | Environment (development/production) | development |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/assignment_db |
| JWT_SECRET | Secret key for JWT tokens | - |
| JWT_EXPIRE | JWT token expiration | 7d |
| CORS_ORIGIN | CORS allowed origin | http://localhost:3000 |

## Deployment

The application is ready for deployment to various platforms. See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Render (Recommended)

1. Push code to GitHub
2. Sign up at [render.com](https://render.com)
3. Create new Web Service from GitHub repo
4. Set environment variables (see DEPLOYMENT.md)
5. Deploy!

**Live API URL:** After deployment, your API will be available at your Render URL.

## License

ISC

## Author

Associate Backend Engineer Assignment

