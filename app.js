import express from 'express';
import debug from 'debug';
import * as server from './config/server.js';
import { homeRouter } from './routes/home.js';
import profileRoutes from './routes/profileRoutes.js';
import skillRoutes from './routes/skillRoutes.js';
import authRoutes from './routes/authRoutes.js';
import path from 'path';
import cookieParser from 'cookie-parser';

// Setup debug module to spit out all messages
// Do `npn start` to see the debug messages
export const codeTrace = debug('comp3028:server');

// Start the app
export const app = express();
server.setup(app)

// Register any middleware here
app.use(express.json());
app.use(express.urlencoded({ extended:true }));
app.use(express.static("public"));
app.use(cookieParser());

// View engine setup
app.set("views", path.join(import.meta.dirname, 'views'));
app.set("view engine", "ejs");



// Register routers here
app.use('/', homeRouter);
app.use('/profiles', profileRoutes);
app.use('/skills', skillRoutes);
app.use('/auth', authRoutes);
app.use('/upload', express.static('uploads'));

// Not encouraged, but this is a simple example of how to register a route without a router.
app.get('/test', (req, res) => {
  res.send('Test');
});

// ####################################### No need to modify below this line #######################################
// Start the server
server.errorHandling(app);
export const runningServer = app.listen(server.port, () => {
  console.log(`Example app listening on port http://127.0.0.1:${server.port}`);
  debug('testing');
});

