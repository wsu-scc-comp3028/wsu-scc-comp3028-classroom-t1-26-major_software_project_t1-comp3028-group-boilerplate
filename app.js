import express from 'express';
import debug from 'debug';
import * as server from './config/server.js';
import { homeRouter } from './routes/home.js';
import dashboardRouter from './routes/dashboard.js';
import alertsRouter from './routes/alerts.js';


export const codeTrace = debug('comp3028:server');

// Start the app
export const app = express();
server.setup(app);



// Register routers here
app.use('/', homeRouter);
app.use('/dashboard', dashboardRouter);
app.use('/alerts', alertsRouter);


app.get('/test', (req, res) => {
  res.send('Test');
});

// Start the server
server.errorHandling(app);
export const runningServer = app.listen(server.port, () => {
  console.log(`Example app listening on port http://127.0.0.1:${server.port}`);
  debug('testing');
});

