const http = require('http');
const fs = require('fs');
const path = require('path');
const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end('<h1>Home Page</h1><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut dignissim suscipit nunc quis varius.</p>');
    }

    else if (req.url === '/about') {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end('<h1>Group Members of SE-2539</h1><p>Aldiyar K.</p><p>Ilya K.</p><p>Abish A.</p>');
    }

    else if (req.method === 'GET' && req.url === '/register') {
        const filePath = path.join(__dirname, 'public', 'register.html');
        const html = fs.readFileSync(filePath, 'utf8');

        res.writeHead(200, {
            'Content-Type': 'text/html'
        });
        res.end(html);
    }


    else {
        res.writeHead(404, {
            'Content-Type': 'text/plain'
        });

        res.end('Page not found');
    }
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
