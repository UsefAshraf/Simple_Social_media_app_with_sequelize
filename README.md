# Sequelize Node.js API

A robust **RESTful API** built with **Node.js**, **Express**, and **Sequelize ORM**, demonstrating a clean architecture using the **Controller-Service-Repository** pattern. This project features a **one-to-many relationship** between Users and Posts.

## 🚀 Features
- **CRUD Operations:** Full Create, Read, Update, and Delete for Users and Posts.  
- **Associations:** One-to-Many relationship (A User has many Posts).  
- **Clean Architecture:** Separation of concerns between routing, business logic, and database access.  
- **Automated Testing:** Comprehensive test suite using Jest and Supertest.  
- **Database Migrations:** Version-controlled database schema.

## 🛠️ Tech Stack
- **Runtime:** Node.js  
- **Framework:** Express.js  
- **ORM:** Sequelize  
- **Database:** MySQL (Production/Dev), SQLite (Testing)  
- **Testing:** Jest & Supertest

## 📂 Project Structure
sequelize/
├── config/ # Database configuration (dev, test, production)
├── Controllers/ # Request handling and response logic
├── migrations/ # Sequelize migration files
├── models/ # Sequelize models and associations
├── repositories/ # Direct database queries (Data Access Layer)
├── routes/ # Express route definitions
├── Services/ # Business logic layer
├── tests/ # Automated Jest tests
├── app.js # Express app initialization
└── server.js # Server entry point

bash
Copy code

## ⚙️ Setup & Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd sequelize
Install dependencies

bash
Copy code
npm install
Database Configuration
Update config/config.json with your MySQL credentials (username, password, host).

Initialize Database & Migrations

bash
Copy code
# Create the database
npx sequelize-cli db:create

# Run migrations to create tables
npx sequelize-cli db:migrate
🧪 Running Tests
The project uses a dedicated MySQL database (sequelize_test) for testing.

bash
Copy code
# Create the test database
npx sequelize-cli db:create --env test

# Run migrations for the test environment
npx sequelize-cli db:migrate --env test

# Execute tests
npm test
🛣️ API Endpoints
User Routes
Method	Endpoint	Description
POST	/users	Create a new user
GET	/users	Get all users
GET	/users/:id	Get user by ID
PUT	/users/:id	Update user
DELETE	/users/:id	Delete user

Post Routes
Method	Endpoint	Description
POST	/posts	Create a post (requires userid)
GET	/posts	Get all posts
GET	/posts/:id	Get post by ID
GET	/posts/user/:id	Get all posts by a specific user
PUT	/posts/:id	Update post
DELETE	/posts/:id	Delete post