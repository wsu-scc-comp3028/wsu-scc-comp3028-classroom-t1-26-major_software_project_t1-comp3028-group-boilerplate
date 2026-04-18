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
app.get('/create-test-user', async (req, res) => {
  const bcrypt = (await import('bcrypt')).default;
  const { users } = await import('./models/userModel.js');

  const email = 'test@test.com';

  const existingUser = users.find((user) => user.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'Email already exists' });
  }

  const hashedPassword = await bcrypt.hash('123456', 10);

  const newUser = {
    id: users.length + 1,
    name: 'Sukhman',
    email,
    password: hashedPassword
  };

  users.push(newUser);

  res.status(201).json({
    message: 'User created successfully',
    user: newUser
  });
});
server.errorHandling(app);

export const runningServer = app.listen(server.port, () => {
  console.log(`Server running at http://127.0.0.1:${server.port}`);
});