import express from 'express';
import notificationRoutes from './routes/notificationRoutes.js';

const app = express();

app.use(express.json());
app.use('/', notificationRoutes);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});