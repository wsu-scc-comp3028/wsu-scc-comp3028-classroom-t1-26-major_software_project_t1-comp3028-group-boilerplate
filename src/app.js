// Import Express so we can create a web server

import express from 'express';

// Import the notification routes file
import notificationRoutes from './routes/notificationRoutes.js';

// Create the Express application
const app = express();

// Allow the server to read JSON data from requests
app.use(express.json());


// Allow the server to read JSON data from requests
app.use('/', notificationRoutes);

// Start the server on port 3000

app.listen(3000, () => {
  console.log('Server running on port 3000');
});