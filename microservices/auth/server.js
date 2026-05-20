const http = require('http');
const port = 3001;
const server = http.createServer((req, res) => {
    if (req.url === '/metrics') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('http_requests_total{service="auth", status="200"} 42\n');
    } else {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: "OK", service: "Auth Service", message: "Authenticated" }));
    }
});
server.listen(port, () => console.log(`Auth service running on port ${port}`));