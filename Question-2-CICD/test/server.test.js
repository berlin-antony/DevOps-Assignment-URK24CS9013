const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { appHandler } = require('../src/server');

function request(path) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(appHandler);
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      http.get(`http://127.0.0.1:${port}${path}`, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          server.close();
          resolve({ status: res.statusCode, body: JSON.parse(body) });
        });
      }).on('error', error => { server.close(); reject(error); });
    });
  });
}

test('health endpoint returns OK', async () => {
  const response = await request('/health');
  assert.equal(response.status, 200);
  assert.equal(response.body.status, 'OK');
});

test('products endpoint returns product list', async () => {
  const response = await request('/products');
  assert.equal(response.status, 200);
  assert.equal(response.body.length, 3);
  assert.equal(response.body[0].name, 'T-Shirt');
});

test('unknown endpoint returns 404', async () => {
  const response = await request('/unknown');
  assert.equal(response.status, 404);
});
