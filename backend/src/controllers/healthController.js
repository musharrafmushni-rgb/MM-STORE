import { env } from '../config/env.js'

/**
 * GET /
 * Returns a basic confirmation that the API server is running.
 */
export function getRootStatus(_req, res) {
  res.status(200).json({
    success: true,
    message: 'MM STORE API is running',
  })
}

/**
 * GET /api/v1/health
 * Reports API server health only (does not check database connectivity).
 */
export function getHealthStatus(_req, res) {
  res.status(200).json({
    success: true,
    message: 'MM STORE backend is healthy',
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
  })
}
