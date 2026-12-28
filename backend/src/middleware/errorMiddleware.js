import { env } from '../config/env.js'

/**
 * Centralized Express error-handling middleware.
 * Formats malformed JSON errors as HTTP 400 and hides stack traces in production.
 */
export function errorMiddleware(err, _req, res, _next) {
  // Handle invalid JSON bodies thrown by express.json()
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON payload in request body.',
    })
  }

  const statusCode = err.statusCode || err.status || 500
  const message =
    statusCode >= 500 && env.nodeEnv === 'production'
      ? 'Internal server error'
      : err.message || 'Internal server error'

  const response = {
    success: false,
    message,
  }

  if (env.nodeEnv === 'development' && err.stack) {
    response.stack = err.stack
  }

  return res.status(statusCode).json(response)
}
