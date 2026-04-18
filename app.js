import express from 'express';
import debug from 'debug';
import * as server from './config/server.js';
import userRoutes from './routes/userRoutes.js';

export const codeTrace = debug('comp3028:server');

export const app = express();
server.setup(app);

app.use(express.json());

app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('API is running');
});

server.errorHandling(app);

export const runningServer = app.listen(server.port, () => {
  console.log(`Server running at http://127.0.0.1:${server.port}`);
});