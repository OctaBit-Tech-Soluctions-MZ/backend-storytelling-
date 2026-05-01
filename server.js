const http = require('http');
const app = require('./app');
const sequelize = require('./common/database');
const defineUser = require('./common/models/User');
const definePresentation = require('./common/models/Presentation');
const defineSlide = require('./common/models/Slide');
const { initSockets } = require('./sockets');

const PORT = process.env.PORT || 3000;

// Sequelize
const User = defineUser(sequelize);
const Presentation = definePresentation(sequelize);
const Slide = defineSlide(sequelize);
sequelize.sync()
  .then(() => console.log('Database synced'))
  .catch(err => console.error('Database sync error:', err));

// HTTP server
const server = http.createServer(app);

// Inicializa WebSocket
//initSockets(server);

// Start
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));