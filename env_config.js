const http = require('http');

// Пріоритет: 1. Аргумент консолі, 2. Перемінна середовища, 3. Дефолтний порт 3000
const port = process.argv[2] || process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('OK');
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

server.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
