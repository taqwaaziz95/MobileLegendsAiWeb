/**
 * Global error-handling middleware.
 */
function errorHandler(err, _req, res, _next) {
  console.error("[Error]", err.message);

  const status = err.status || 500;
  res.status(status).json({
    error: status === 500 ? "Internal Server Error" : err.message,
  });
}

module.exports = errorHandler;
