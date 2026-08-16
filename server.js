const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/db');

// Import models so Sequelize knows about them before sync
require('./models/User');
require('./models/Request');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/requests', require('./routes/requestRoutes'));

app.get('/', (req, res) => res.send('SkillSwap API is running'));

const PORT = process.env.PORT || 5000;

sequelize.sync() // creates tables automatically if they don't exist
  .then(() => {
    console.log('MySQL connected & tables synced');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error('DB connection error:', err));
