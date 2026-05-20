const http = require('http');
const port = 3004;
const server = http.createServer((req, res) => {
    if (req.url === '/metrics') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('http_requests_total{service="payment", status="200"} 34\n');
    } else {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: "OK", service: "Payment Service", transaction: "SUCCESS" }));
    }
});
server.listen(port, () => console.log(`Payment service running on port ${port}`));