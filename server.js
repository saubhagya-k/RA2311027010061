require('dotenv').config();
const express = require('express');
const cors = require('cors');
const logger = require('./middleware/logger');

const app = express();
const PORT = process.env.PORT || 3214;


app.use(cors());
app.use(express.json());      // Middleware
app.use(logger);  


app.get('/', (req, res) => {
  res.send('Campus Notifications API is running');      // Basic test route
});


const notificationsRouter = require('./routes/notifications');    // Placeholder for notifications routes
app.use('/api/v1/notifications', notificationsRouter);


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);   // Start server
});