# Book Management API

## 1. Project Description

The Book Management API is a RESTful API built using Node.js and Express.js. It allows users to manage a collection of books through standard HTTP methods.

The API supports creating, retrieving, updating, filtering, and deleting books.

## 2. Technologies Used

- Node.js (v22.9.0 or later)
- Express.js
- JavaScript (ES Modules)
- npm
- JSON

## 3. Project Structure

```text
book-management-api/
│
├── app.js
├── server.js
├── books.js
├── config.js
├── books.json
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

### File Descriptions

- **app.js:** Configures Express and defines API routes.
- **server.js:** Loads the initial book data and starts the server.
- **books.js:** Handles book data operations and ID generation.
- **config.js:** Reads and validates the server port.
- **books.json:** Contains the initial book records.
- **.env.example:** Provides an example environment configuration.
- **.gitignore:** Excludes files such as `node_modules` and `.env`.

## 4. Installation and Setup

### Prerequisites

Install Node.js (version 22.9.0 or later) and npm.

### Clone the Repository

```bash
git clone https://github.com/haleluyad/book-management-api.git
```

Navigate to the project directory:

```bash
cd book-management-api
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

The application uses port 3000 by default.

To use a custom port, create a `.env` file in the project root:

```env
PORT=3000
```

The `.env` file is optional.

### Start the Server

```bash
npm start
```

For development with automatic restart:

```bash
npm run dev
```

The server runs at:

`http://localhost:3000`

## 5. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check server status |
| GET | `/books` | Retrieve all books |
| GET | `/books?genre=Fiction` | Filter books by genre |
| GET | `/books/:id` | Retrieve a book by ID |
| POST | `/books` | Create a new book |
| PUT | `/books/:id` | Replace an existing book |
| PATCH | `/books/:id` | Update selected book fields |
| DELETE | `/books/:id` | Delete a book |

### 5.1 Health Check

**Request:**

```http
GET /health
```

**Successful Response (200):**

```json
{
  "status": "ok"
}
```

### 5.2 Get All Books

**Request:**

```http
GET /books
```

Returns all available books.

### 5.3 Filter Books by Genre

**Request:**

```http
GET /books?genre=Fiction
```

Returns books matching the specified genre. Genre filtering is case-insensitive.

### 5.4 Get a Book by ID

**Request:**

```http
GET /books/1
```

Returns the book with the specified ID.

### 5.5 Create a Book

**Request:**

```http
POST /books
```

**Request Body:**

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "genre": "Programming"
}
```

**Successful Response (201):**

The server automatically generates a unique ID for the new book.

### 5.6 Replace a Book

**Request:**

```http
PUT /books/1
```

**Request Body:**

```json
{
  "title": "Deep Work",
  "author": "Cal Newport",
  "genre": "Productivity"
}
```

PUT replaces all three book fields while preserving the existing ID.

### 5.7 Update Selected Book Fields

**Request:**

```http
PATCH /books/1
```

**Request Body:**

```json
{
  "genre": "Personal Development"
}
```

PATCH updates only the supplied fields.

### 5.8 Delete a Book

**Request:**

```http
DELETE /books/1
```

**Successful Response:**

`204 No Content`

The response has no body.

## 6. Validation and Error Handling

The API validates incoming requests and returns appropriate HTTP status codes.

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 204 | Resource deleted successfully |
| 400 | Invalid input, ID, or malformed JSON |
| 404 | Book or route not found |
| 500 | Internal server error |

Validation rules include:

- Title, author, and genre are required when creating or replacing a book.
- Book fields must contain non-empty strings.
- Client-supplied IDs are rejected.
- PATCH requires at least one valid field.
- Invalid book IDs are rejected.
- Empty genre filters are rejected.
- Malformed JSON is handled with a JSON error response.
- Error responses do not expose internal stack traces.

## 7. Concepts Implemented

This project demonstrates several backend development concepts:

- **RESTful API:** Using HTTP methods to perform CRUD operations.
- **Express.js:** Creating and managing API routes.
- **ES Modules:** Organizing code using `import` and `export`.
- **Asynchronous JavaScript:** Reading JSON data using `async` and `await`.
- **File System:** Using Node.js `fs/promises` to read the initial book data.
- **Path Module:** Resolving file paths independently of the terminal's current directory.
- **Environment Variables:** Configuring the server port using `process.env`.
- **In-Memory Storage:** Managing books in a JavaScript array.
- **Error Handling:** Handling invalid requests and unexpected errors.

## 8. Limitations

- Book records are stored in memory while the server is running.
- Changes made through the API are not permanently saved to `books.json`.
- Restarting the server reloads the original seed data.
- The API does not use a database or authentication system.

## 9. Conclusion

The Book Management API demonstrates the implementation of a RESTful backend application using Node.js and Express.js. It provides CRUD functionality, input validation, error handling, and environment-based configuration.
