const http = require('http');
const port = 3003;
let isDatabaseConfigCorrect = false; 

const server = http.createServer((req, res) => {
    if (req.url === '/metrics') {
        const status = isDatabaseConfigCorrect ? "200" : "500";
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end(`http_requests_total{service="order", status="${status}"} 55\n`);
    } else if (req.url === '/fix-config' && req.method === 'POST') {
        isDatabaseConfigCorrect = true; 
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: "Database configuration fixed" }));
    } else {
        if (!isDatabaseConfigCorrect) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: "Internal Server Error", message: "Database configuration mismatch" }));
        } else {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ status: "OK", service: "Order Service", orders: [{ id: 1, total: 500 }] }));
        }
    }
});
server.listen(port, () => console.log(`Order service running on port ${port}`));