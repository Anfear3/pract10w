const http = require('http');
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    // Базові захисні хедери (для всіх відповідей, крім OPTIONS або 404, але краще додати всюди)
    const setSecurityHeaders = (statusCode, headers = {}) => {
        res.writeHead(statusCode, {
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'DENY',
            'Referrer-Policy': 'no-referrer',
            'Access-Control-Allow-Origin': '*',
            ...headers
        });
    };

    // Обробка CORS preflight запиту OPTIONS
    if (req.method === 'OPTIONS') {
        res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
        });
        return res.end();
    }

    try {
        if (req.url === '/health' && req.method === 'GET') {
            setSecurityHeaders(200, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ ok: true }));
        }

        if (req.url === '/boom' && req.method === 'GET') {
            // Симулюємо краш сервера
            throw new Error('Boom!');
        }

        // Всі інші невідомі маршрути
        setSecurityHeaders(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');

    } catch (err) {
        // Перехоплюємо помилку від /boom, віддаємо 500 і не даємо серверу впасти
        setSecurityHeaders(500, { 'Content-Type': 'text/plain' });
        res.end('Internal Server Error');
    }
});

server.listen(port, () => {
    console.log(`Hardened server running on port ${port}`);
});
