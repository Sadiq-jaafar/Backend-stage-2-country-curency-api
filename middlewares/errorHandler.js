
const errorHandler = (err, req, res, next) => {
  console.error("❌ Error caught:", err);

  // Handle Mongoose validation errors
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: "Validation failed",
      details: Object.fromEntries(
        Object.entries(err.errors).map(([key, value]) => [key, value.message])
      )
    });
  }

  let statusCode = err.status || 500;
  let message = err.message || "Internal server error";

  // Handle known custom errors
  switch (statusCode) {
    case 400:
      message = err.message || "Validation failed";
      break;
    case 404:
      message = err.message || "Resource not found";
      break;
    case 409:
      message = err.message || "Conflict: Resource already exists";
      break;
    case 422:
      message = err.message || "Unprocessable entity";
      break;
    case 503:
      message = err.message || "External data source unavailable";
      break;
    default:
      message = err.message || "Internal server error";
  }

  return res.status(statusCode).json({
    error: message,
    ...(err.details && { details: err.details }),
  });
};

export default errorHandler;
