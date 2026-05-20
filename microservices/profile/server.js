const http = require('http');
const port = 3006;
const server = http.createServer((req, res) => {
    if (req.url === '/metrics') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('http_requests_total{service="profile", status="200"} 71\n');
    } else {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: "OK", service: "User Profile Service", user: { name: "Bolat Sagynysh", role: "Student" } }));
    }
});
server.listen(port, () => console.log(`Profile service running on port ${port}`));