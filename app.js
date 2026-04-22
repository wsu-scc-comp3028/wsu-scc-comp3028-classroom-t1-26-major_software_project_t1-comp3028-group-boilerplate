import express from 'express';
import debug from 'debug';
import * as server from './config/server.js';

import authRoutes from './routes/LoginAuth.js';
import studentRoutes from './routes/StudentDashboard.js';
import advisorRoutes from './routes/CareerAdvisorDashboard.js';

// Setup debug module to spit out all messages
// Do `npn start` to see the debug messages
export const codeTrace = debug('comp3028:server');

// Start the app
export const app = express();
server.setup(app)

// Register any middleware here

// Register routers here
app.use('/', authRoutes);
app.use('/student', studentRoutes);
app.use('/advisor', advisorRoutes);

// Not encouraged, but this is a simple example of how to register a route without a router.
app.get('/', (req, res) => {
  res.send('Home page');
});

// ####################################### No need to modify below this line #######################################
// Start the server
server.errorHandling(app);
export const runningServer = app.listen(server.port, () => {
  console.log(`Example app listening on port http://127.0.0.1:${server.port}`);
  debug('testing');
});

