import express from 'express';
import debug from 'debug';
import * as server from './config/server.js';
import { homeRouter } from './routes/home.js';
import notificationRoutes from './routes/notificationRoutes.js';

export const codeTrace = debug('comp3028:server');

export const app = express();
server.setup(app);

// Register routers here
app.use('/notifications', notificationRoutes);
app.use('/', homeRouter);

app.get('/test', (req, res) => {
  res.send('Test');
});

server.errorHandling(app);

export const runningServer = app.listen(server.port, () => {
  console.log(`Example app listening on port http://127.0.0.1:${server.port}`);
  debug('testing');
});