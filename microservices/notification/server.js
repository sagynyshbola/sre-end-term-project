const http = require('http');
const port = 3005;
const server = http.createServer((req, res) => {
    if (req.url === '/metrics') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('http_requests_total{service="notification", status="200"} 88\n');
    } else {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: "OK", service: "Notification Service", alert: "Sent" }));
    }
});
server.listen(port, () => console.log(`Notification service running on port ${port}`));