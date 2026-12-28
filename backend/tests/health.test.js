import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import app from '../src/app.js'
import { env } from '../src/config/env.js'

describe('MM STORE API — Step 01', () => {
  it('GET / returns HTTP 200 and expected status message', async () => {
    const res = await request(app).get('/')

    assert.equal(res.status, 200)
    assert.match(res.headers['content-type'], /application\/json/)
    assert.deepEqual(res.body, {
      success: true,
      message: 'MM STORE API is running',
    })
  })

  it('GET /api/v1/health returns HTTP 200 with valid JSON and dynamic ISO timestamp', async () => {
    const res = await request(app).get('/api/v1/health')

    assert.equal(res.status, 200)
    assert.match(res.headers['content-type'], /application\/json/)
    assert.equal(res.body.success, true)
    assert.equal(res.body.message, 'MM STORE backend is healthy')
    assert.equal(res.body.environment, env.nodeEnv)
    assert.equal(typeof res.body.timestamp, 'string')
    assert.ok(!Number.isNaN(Date.parse(res.body.timestamp)), 'timestamp must be valid ISO date')
  })

  it('GET /api/v1/unknown returns HTTP 404 with consistent JSON error payload', async () => {
    const res = await request(app).get('/api/v1/unknown')

    assert.equal(res.status, 404)
    assert.match(res.headers['content-type'], /application\/json/)
    assert.equal(res.body.success, false)
    assert.equal(typeof res.body.message, 'string')
  })

  it('Invalid JSON request body returns HTTP 400', async () => {
    const res = await request(app)
      .post('/api/v1/health')
      .set('Content-Type', 'application/json')
      .send('{ "broken": ')

    assert.equal(res.status, 400)
    assert.match(res.headers['content-type'], /application\/json/)
    assert.equal(res.body.success, false)
    assert.equal(res.body.message, 'Invalid JSON payload in request body.')
  })

  it('Allowed frontend origin receives Access-Control-Allow-Origin header', async () => {
    const allowedOrigin = env.allowedOrigins[0]
    const res = await request(app).get('/api/v1/health').set('Origin', allowedOrigin)

    assert.equal(res.status, 200)
    assert.equal(res.headers['access-control-allow-origin'], allowedOrigin)
    assert.equal(res.headers['access-control-allow-credentials'], 'true')
  })

  it('Unauthorized origin does not receive Access-Control-Allow-Origin header', async () => {
    const res = await request(app)
      .get('/api/v1/health')
      .set('Origin', 'https://unauthorized-example.test')

    assert.equal(res.status, 200)
    assert.equal(res.headers['access-control-allow-origin'], undefined)
  })

  it('Security headers from Helmet are present', async () => {
    const res = await request(app).get('/api/v1/health')

    assert.equal(res.headers['x-content-type-options'], 'nosniff')
    assert.equal(res.headers['x-powered-by'], undefined)
    assert.ok(res.headers['x-frame-options'] || res.headers['content-security-policy'])
  })
})
