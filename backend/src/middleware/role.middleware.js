const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'ADMIN') {
    const error = new Error('Forbidden: admin access required');
    error.statusCode = 403;
    throw error;
  }
  next();
};

module.exports = { requireAdmin };