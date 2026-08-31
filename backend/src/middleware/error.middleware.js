const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  const response = {
    message: err.message || 'Internal Server Error',
  };

  if (err.details) response.errors = err.details;

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    response.message = 'Resource not found';
    return res.status(404).json(response);
  }

  // Mongoose duplicate key (e.g. unique email)
  if (err.code === 11000) {
    response.message = 'Duplicate field value entered';
    return res.status(409).json(response);
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    response.message = Object.values(err.errors).map((e) => e.message).join(', ');
    return res.status(400).json(response);
  }

  if (process.env.NODE_ENV !== 'production') {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};

const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

module.exports = { errorHandler, notFound };