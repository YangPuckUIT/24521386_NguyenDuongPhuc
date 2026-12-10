export function notFoundHandler(req, res) {
  res.status(404).json({
    error: "Route not found",
  });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  console.error(err);

  if (err.name === "ValidationError") {
    return res.status(400).json({
      error: "Validation failed",
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      error: "Invalid resource ID",
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      error: "Duplicate resource",
    });
  }

  const status = err.status || err.statusCode;

  if (err.status === 409 || err.statusCode === 409) {
    return res.status(409).json({
      error: err.message,
    });
  }

  if (Number.isInteger(status) && status >= 400 && status < 500) {
    return res.status(status).json({
      error: "Invalid request",
    });
  }

  return res.status(500).json({
    error: "Internal server error",
  });
}
