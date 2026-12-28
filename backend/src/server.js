import app from './app.js'
import { env } from './config/env.js'

const server = app.listen(env.port, () => {
  console.log(
    `MM STORE API server running on http://localhost:${env.port} (${env.nodeEnv})`,
  )
})

// Handle HTTP server startup errors (e.g., port already in use)
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${env.port} is already in use. Please choose another PORT.`)
  } else {
    console.error('Failed to start server:', error.message)
  }
  process.exit(1)
})

// Graceful shutdown for process termination signals
function shutdown(signal) {
  console.log(`\nReceived ${signal}. Shutting down MM STORE API server gracefully...`)
  server.close((error) => {
    if (error) {
      console.error('Error while closing server:', error.message)
      process.exit(1)
    }
    console.log('Server closed cleanly.')
    process.exit(0)
  })

  // Force exit if connections hang longer than 10 seconds
  setTimeout(() => {
    console.error('Forced shutdown after timeout.')
    process.exit(1)
  }, 10000).unref()
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
