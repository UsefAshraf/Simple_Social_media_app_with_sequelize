Sequelize Node.js APIA robust RESTful API built with Node.js, Express, and Sequelize ORM. This project demonstrates a clean architecture using the Controller-Service-Repository pattern, featuring a one-to-many relationship between Users and Posts.🚀 FeaturesCRUD Operations: Full Create, Read, Update, and Delete for Users and Posts.Associations: One-to-Many relationship (A User has many Posts).Clean Architecture: Separation of concerns between routing, business logic, and database access.Automated Testing: Comprehensive test suite using Jest and Supertest.Database Migrations: Version-controlled database schema.🛠️ Tech StackRuntime: Node.jsFramework: Express.jsORM: SequelizeDatabase: MySQL (Production/Dev), SQLite (Testing)Testing: Jest & Supertest📂 Project StructurePlaintextsequelize/
├── config/             # Database configuration (dev, test, production)
├── Controllers/        # Request handling and response logic
├── migrations/         # Sequelize migration files
├── models/             # Sequelize models and associations
├── repositories/       # Direct database queries (Data Access Layer)
├── routes/             # Express route definitions
├── Services/           # Business logic layer
├── tests/              # Automated Jest tests
├── app.js              # Express app initialization
└── server.js           # Server entry point
⚙️ Setup & Installation1. Clone the repositoryBashgit clone https://github.com/your-username/sequelize.git
cd sequelize
2. Install dependenciesBashnpm install
3. Database ConfigurationUpdate config/config.json with your MySQL credentials (username, password, and host).4. Initialize Database & MigrationsBash# Create the database
npx sequelize-cli db:create

# Run migrations to create tables
npx sequelize-cli db:migrate
🧪 Running TestsThe project uses a dedicated MySQL database (sequelize_test) for testing to ensure your development data remains safe.Create the test database:Bashnpx sequelize-cli db:create --env test
Run migrations for the test environment:Bashnpx sequelize-cli db:migrate --env test
Execute tests:Bashnpm test
🛣️ API EndpointsUser RoutesMethodEndpointDescriptionPOST/usersCreate a new userGET/usersGet all usersGET/users/:idGet user by IDPUT/users/:idUpdate userDELETE/users/:idDelete userPost RoutesMethodEndpointDescriptionPOST/postsCreate a post (requires userid)GET/postsGet all postsGET/posts/:idGet post by IDGET/posts/user/:idGet all posts by a specific userPUT/posts/:idUpdate postDELETE/posts/:idDelete post