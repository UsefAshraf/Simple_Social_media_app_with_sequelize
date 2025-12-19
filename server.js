const db = require('./models');
const app = require('./app');
const { sequelize } = require('./models'); // adjust path if needed

async function startServer(retries = 5) {
  // Wait for DB connection
  for (let i = 0; i < retries; i++) {
    try {
      await sequelize.authenticate();
      console.log('Database connected');
      break;
    } catch (error) {
      console.log(`DB connection failed, retrying in 5s... (${i + 1}/${retries})`);
      await new Promise(res => setTimeout(res, 5000));
    }
  }

  // Sync tables AFTER DB connection
  try {
    await sequelize.sync({ force: false }); // set true only for dev
    console.log('Database & tables synced');
  } catch (err) {
    console.error('Sync error:', err);
    process.exit(1); // stop if sync fails
  }

  // Start server
  app.listen(3000, '0.0.0.0', () => {
    console.log('Server is running on port 3000');
  });
}

startServer();
