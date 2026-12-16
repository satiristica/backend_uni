const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const publicPath = path.join(__dirname, 'public');
const usersPath = path.join(__dirname, 'users.txt');

app.use(express.static(publicPath));
app.use(express.urlencoded(
    {
    extended: false
    }
));

function escapeHtml(text) {
    return text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');
}

app.get('/', (req, res) => {
    res.send(
    `
    <h1>Home Page</h1>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut dignissim suscipit nunc quis varius.</p>
    `
    );
});

app.get('/about', (req, res) => {
    res.send(
    `<h1>Group Members of SE-2539</h1>
    <p>Aldiyar K.</p>
    <p>Ilya K.</p>
    <p>Abish A.</p>
    `
    );
});

app.get('/register', (req, res) => {
    res.sendFile(path.join(publicPath, 'register.html'));
});

app.post('/register', (req, res) => {
    const { username, email } = req.body ?? {};

    if (typeof username !== 'string' || !/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
        return res.status(400).type('text/plain').send('Invalid username');
    }

    if (typeof email !== 'string' || !email.includes('@') || /[,\r\n]/.test(email)) {
        return res.status(400).type('text/plain').send('Invalid email');
    }

    if (fs.existsSync(usersPath)) {
        const lines = fs.readFileSync(usersPath, 'utf8').split('\n');
        const duplicate = lines.some(line => line.split(',')[0] === username);

        if (duplicate) {
            return res.status(409).type('text/plain').send('Username already exists');
        }
    }

    fs.appendFileSync(usersPath, `${username},${email}\n`);
    res.status(201).type('text/plain').send('Registration successful');
});

app.get('/users', (req, res) => {
    if (!fs.existsSync(usersPath)) {
        return res.send('No users yet');
    }

    const lines = fs.readFileSync(usersPath, 'utf8').split('\n')
        .filter(line => line.trim() !== '');

    const rows = lines.map(line => {
        const [username, email] = line.split(',');
        return `<tr><td>${escapeHtml(username)}</td><td>${escapeHtml(email)}</td></tr>`;
    }).join('\n');

    res.send(`
        <h1>Registered Users</h1>
        <table border="1">
            <tr><th>Username</th><th>Email</th></tr>
            ${rows}
        </table>
    `);
});

app.use((req, res) => {
    res.status(404).type('text/plain').send('Page not found');
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
