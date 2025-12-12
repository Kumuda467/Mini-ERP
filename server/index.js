require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDb } = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const apiRoutes = require('./routes/apiRoutes');
let swaggerUi, YAML, swaggerSpec;
try{
  swaggerUi = require('swagger-ui-express');
  YAML = require('yamljs');
  swaggerSpec = YAML.load('./openapi.yaml');
}catch(e){
  // swagger-ui not installed - docs will be unavailable
  swaggerSpec = null;
}

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api', apiRoutes);
app.get('/health', (req, res) => res.json({ status: 'ok' }));

if(swaggerSpec){
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

const PORT = process.env.PORT || 5000;

let serverInstance;
initDb().then(() => {
  serverInstance = app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
}).catch(err => {
  console.error('Failed to initialize DB', err);
  process.exit(1);
});

module.exports = serverInstance || app; // for tests
