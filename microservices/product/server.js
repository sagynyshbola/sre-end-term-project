const http = require('http');
const port = 3002;
const server = http.createServer((req, res) => {
    if (req.url === '/metrics') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('http_requests_total{service="product", status="200"} 120\n');
    } else {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: "OK", service: "Product Service", items: ["Laptop", "Phone"] }));
    }
});
server.listen(port, () => console.log(`Product service running on port ${port}`));