import express from 'express';
import * as server from './config/server.js';
import userRoutes from './routes/userRoutes.js';
import skillRoutes from './routes/skillRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import progressRoutes from './routes/progressRoutes.js';

export const app = express();
server.setup(app);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use('/api/users', userRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/progress', progressRoutes);

app.get('/', (req, res) => {
  res.sendFile(process.cwd() + '/public/profile.html');
});

server.errorHandling(app);

if (process.env.NODE_ENV !== 'test') {
  app.listen(server.port, () => {
    console.log(`Server running at http://127.0.0.1:${server.port}`);
  });
}