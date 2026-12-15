const http = require('http');
const fs = require('fs');
const path = require('path');

const usersPath = path.join(__dirname, 'users.txt');

function escapeHtml(text) {
    return text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');
}

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(
            '<h1>Home Page</h1><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut dignissim suscipit nunc quis varius.</p>'
        );
    }
    

    else if (req.url === '/about') {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <h1>Group Members of SE-2539</h1>
            <p>Aldiyar K.</p>
            <p>Ilya K.</p>
            <p>Abish A.</p>
            `);
    }


    else if (req.method === 'GET' && req.url === '/register') {
        const filePath = path.join(__dirname, 'public', 'register.html');
        const html = fs.readFileSync(filePath, 'utf8');

        res.writeHead(200, {
            'Content-Type': 'text/html'
        });
        res.end(html);
    }


    else if (req.method === 'GET' && req.url === '/style.css') {
        const filePath = path.join(__dirname, 'public', 'style.css');
        const css = fs.readFileSync(filePath, 'utf8');

        res.writeHead(200, {
            'Content-Type': 'text/css'
        });

        res.end(css);
    }


    else if (req.method === 'POST' && req.url === '/register') {
        let body = '';

        req.setEncoding('utf8');

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            const params = new URLSearchParams(body);

            const username = params.get('username') || '';
            const email = params.get('email') || '';

            if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
                res.writeHead(400, {
                    'Content-Type': 'text/plain'
                });

                return res.end('Invalid username');
            }

            if (!email.includes('@') || email.includes(',') || /[\r\n]/.test(email)) {
                res.writeHead(400, {
                    'Content-Type': 'text/plain'
                });

                return res.end('Invalid email');
            }

            if (fs.existsSync(usersPath)) {
                const data = fs.readFileSync(usersPath, 'utf8');
                const lines = data.split('\n');

                const duplicate = lines.some(line => {
                    return line.split(',')[0] === username;
                });

                if (duplicate) {
                    res.writeHead(409, {
                        'Content-Type': 'text/plain'
                    });

                    return res.end('Username already exists');
                }
            }

            fs.appendFileSync(usersPath, `${username},${email}\n`);

            res.writeHead(201, {
                'Content-Type': 'text/plain'
            });

            res.end('Registration successful');
        });
    }


    else if (req.method === 'GET' && req.url === '/users') {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        if (!fs.existsSync(usersPath)) {
            return res.end('No users yet');
        }

        const data = fs.readFileSync(usersPath, 'utf8');
        const lines = data.split('\n').filter(line => line.trim() !== '');

        let rows = '';

        for (const line of lines) {
            const [username, email] = line.split(',');

            rows += `
                <tr>
                    <td>${escapeHtml(username)}</td>
                    <td>${escapeHtml(email)}</td>
                </tr>
            `;
        }

        res.end(`
            <h1>Registered Users</h1>

            <table border="1">
                <tr>
                    <th>Username</th>
                    <th>Email</th>
                </tr>
                ${rows}
            </table>
        `);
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
