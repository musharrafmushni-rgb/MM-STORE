import dotenv from 'dotenv'

dotenv.config()

const VALID_ENVIRONMENTS = new Set(['development', 'test', 'production'])

/**
 * Parse and validate runtime environment variables.
 * Throws early on invalid configuration so misconfigured deployments fail fast.
 */
function loadEnv() {
  const rawPort = process.env.PORT ?? '5000'
  const port = Number(rawPort)

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid PORT value: "${rawPort}". Must be an integer between 1 and 65535.`)
  }

  const nodeEnv = process.env.NODE_ENV ?? 'development'
  if (!VALID_ENVIRONMENTS.has(nodeEnv)) {
    throw new Error(
      `Invalid NODE_ENV value: "${nodeEnv}". Allowed values: development, test, production.`,
    )
  }

  const rawClientUrl = process.env.CLIENT_URL ?? 'http://localhost:5173'
  const allowedOrigins = rawClientUrl
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean)

  if (allowedOrigins.length === 0) {
    throw new Error('CLIENT_URL must contain at least one valid origin.')
  }

  return Object.freeze({
    port,
    nodeEnv,
    clientUrl: allowedOrigins[0],
    allowedOrigins,
  })
}

export const env = loadEnv()
