const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.routes');
const taskRoutes = require('./routes/task.routes');
const userRoutes = require('./routes/user.routes');
const { errorHandler, notFound } = require('./middleware/error.middleware');

const app = express();

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
);

app.use(express.json());
app.use('/api', authRoutes);
app.use('/api', taskRoutes);
app.use('/api', userRoutes);

app.use(notFound);
app.use(errorHandler); // must be last — Express identifies error middleware by its 4-arg signature

module.exports = app;