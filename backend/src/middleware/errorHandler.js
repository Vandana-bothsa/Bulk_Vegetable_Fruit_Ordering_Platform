const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Database constraint errors
  if (err.message.includes('UNIQUE constraint')) {
    return res.status(400).json({ error: 'Product already exists' });
  }

  // Validation errors
  if (err.message.includes('Invalid status')) {
    return res.status(400).json({ error: err.message });
  }

  // Not found errors
  if (err.message.includes('not found')) {
    return res.status(404).json({ error: err.message });
  }

  // Default error
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
};

module.exports = errorHandler;


