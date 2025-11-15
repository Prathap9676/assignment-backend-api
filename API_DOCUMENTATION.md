# API Documentation

Complete API documentation for the Backend Assignment project.

## Base URL

```
http://localhost:3000/api
```

## Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your-token>
```

## Endpoints

### Authentication Endpoints

#### 1. Register User

Create a new user account.

**Endpoint:** `POST /api/auth/register`

**Access:** Public

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Validation Rules:**
- `name`: Required, 2-50 characters
- `email`: Required, valid email format, unique
- `password`: Required, minimum 6 characters

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "User already exists with this email"
}
```

---

#### 2. Login

Authenticate user and receive JWT token.

**Endpoint:** `POST /api/auth/login`

**Access:** Public

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

#### 3. Get Current User

Get the currently authenticated user's information.

**Endpoint:** `GET /api/auth/me`

**Access:** Private

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "isActive": true
    }
  }
}
```

---

### User Endpoints

#### 4. Get All Users

Retrieve a paginated list of all users.

**Endpoint:** `GET /api/users?page=1&limit=10`

**Access:** Private (Admin only)

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Success Response (200):**
```json
{
  "success": true,
  "count": 10,
  "total": 50,
  "page": 1,
  "pages": 5,
  "data": {
    "users": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com",
        "role": "user"
      }
    ]
  }
}
```

---

#### 5. Get Single User

Get details of a specific user.

**Endpoint:** `GET /api/users/:id`

**Access:** Private

**URL Parameters:**
- `id`: User ID

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "User not found"
}
```

---

#### 6. Update User

Update user information.

**Endpoint:** `PUT /api/users/:id`

**Access:** Private (Own profile or Admin)

**URL Parameters:**
- `id`: User ID

**Request Body:**
```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "role": "admin"
}
```

**Note:** All fields are optional. Only admins can change roles.

**Success Response (200):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Updated Name",
      "email": "updated@example.com"
    }
  }
}
```

---

#### 7. Delete User

Delete a user account.

**Endpoint:** `DELETE /api/users/:id`

**Access:** Private (Admin only)

**URL Parameters:**
- `id`: User ID

**Success Response (200):**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

### Post Endpoints

#### 8. Get All Posts

Retrieve a paginated list of posts.

**Endpoint:** `GET /api/posts?page=1&limit=10`

**Access:** Public (Authentication optional)

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Behavior:**
- Public users: Only see published posts
- Authenticated users: See published posts + their own unpublished posts
- Admin users: See all posts

**Success Response (200):**
```json
{
  "success": true,
  "count": 10,
  "total": 50,
  "page": 1,
  "pages": 5,
  "data": {
    "posts": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "title": "My First Post",
        "content": "This is the content",
        "author": {
          "_id": "507f1f77bcf86cd799439011",
          "name": "John Doe",
          "email": "john@example.com"
        },
        "tags": ["tech", "programming"],
        "isPublished": true,
        "views": 42,
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

---

#### 9. Get Single Post

Get details of a specific post.

**Endpoint:** `GET /api/posts/:id`

**Access:** Public (Authentication optional)

**URL Parameters:**
- `id`: Post ID

**Note:** Viewing a post increments its view count.

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "post": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "My First Post",
      "content": "This is the content",
      "author": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "tags": ["tech", "programming"],
      "isPublished": true,
      "views": 43,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

---

#### 10. Create Post

Create a new post.

**Endpoint:** `POST /api/posts`

**Access:** Private

**Request Body:**
```json
{
  "title": "My First Post",
  "content": "This is the content of my post",
  "tags": ["tech", "programming"],
  "isPublished": true
}
```

**Validation Rules:**
- `title`: Required, max 200 characters
- `content`: Required
- `tags`: Optional, array of strings
- `isPublished`: Optional, boolean (default: false)

**Success Response (201):**
```json
{
  "success": true,
  "message": "Post created successfully",
  "data": {
    "post": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "My First Post",
      "content": "This is the content",
      "author": "507f1f77bcf86cd799439011",
      "tags": ["tech", "programming"],
      "isPublished": true,
      "views": 0
    }
  }
}
```

---

#### 11. Update Post

Update an existing post.

**Endpoint:** `PUT /api/posts/:id`

**Access:** Private (Author or Admin)

**URL Parameters:**
- `id`: Post ID

**Request Body:**
```json
{
  "title": "Updated Title",
  "content": "Updated content",
  "isPublished": true
}
```

**Note:** All fields are optional. Only the author or admin can update a post.

**Success Response (200):**
```json
{
  "success": true,
  "message": "Post updated successfully",
  "data": {
    "post": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Updated Title",
      "content": "Updated content"
    }
  }
}
```

---

#### 12. Delete Post

Delete a post.

**Endpoint:** `DELETE /api/posts/:id`

**Access:** Private (Author or Admin)

**URL Parameters:**
- `id`: Post ID

**Success Response (200):**
```json
{
  "success": true,
  "message": "Post deleted successfully"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    {
      "msg": "Email is required",
      "param": "email"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "User role 'user' is not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting

Currently not implemented. Consider adding rate limiting for production use.

## Pagination

Endpoints that return lists support pagination:
- `page`: Page number (starts at 1)
- `limit`: Items per page

Response includes:
- `count`: Number of items in current page
- `total`: Total number of items
- `page`: Current page number
- `pages`: Total number of pages

## Examples

### Example: Complete User Flow

1. **Register:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

2. **Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

3. **Create Post:**
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"title":"My Post","content":"Content here","isPublished":true}'
```

4. **Get Posts:**
```bash
curl http://localhost:3000/api/posts
```

