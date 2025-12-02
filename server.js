const http = require('http');
const app = require('./app');
const sequelize = require('./models').sequelize;
const setupSocket = require('./socket');
const createDefaultRolesAndAdmin = require('./config/initialSetup');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('Database connected.');

    await sequelize.sync({ alter: true }); 

    await createDefaultRolesAndAdmin();

    const server = http.createServer(app);

    const io = setupSocket(server);

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Error starting server:', error);
  }
}

startServer();
