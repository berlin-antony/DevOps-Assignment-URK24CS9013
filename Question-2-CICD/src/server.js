const http = require('node:http');

const products = [
  { id: 1, name: 'T-Shirt', price: 499 },
  { id: 2, name: 'Backpack', price: 899 },
  { id: 3, name: 'Water Bottle', price: 299 }
];

function appHandler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200);
    return res.end(JSON.stringify({ status: 'OK', service: 'online-shopping-api' }));
  }
  if (req.method === 'GET' && req.url === '/products') {
    res.writeHead(200);
    return res.end(JSON.stringify(products));
  }
  res.writeHead(404);
  return res.end(JSON.stringify({ message: 'Route not found' }));
}

const server = http.createServer(appHandler);
if (require.main === module) {
  const port = process.env.PORT || 3000;
  server.listen(port, () => console.log(`Shopping API running on port ${port}`));
}
module.exports = { appHandler, server, products };
