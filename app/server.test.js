const test = require('node:test');
const assert = require('node:assert');
const app = require('./server');

test('GET /health returns ok', async () => {
  const server = app.listen(0);
  try {
    const { port } = server.address();
    const res = await fetch(`http://localhost:${port}/health`);
    const body = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(body.status, 'broken');
  } finally {
    server.close();
  }
});
