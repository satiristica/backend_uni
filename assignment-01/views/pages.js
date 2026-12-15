const path = require('path');

const registerPagePath = path.join(__dirname, '..', 'public', 'register.html');

function homePage() {
    return `
    <h1>Home Page</h1>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut dignissim suscipit nunc quis varius.</p>
    `;
}

function aboutPage() {
    return `
        <h1>Group Members of SE-2539</h1>
        <p>Aldiyar K.</p>
        <p>Ilya K.</p>
        <p>Abish A.</p>
    `;
}

function escapeHtml(text) {
    return text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');
}

function usersPage(users) {
    const rows = users.map(({ username, email }) => `
        <tr>
            <td>${escapeHtml(username)}</td>
            <td>${escapeHtml(email)}</td>
        </tr>
    `).join('');

    return `
        <h1>Registered Users</h1>
        <table border="1">
            <tr><th>Username</th><th>Email</th></tr>
            ${rows}
        </table>
    `;
}

module.exports = {
    homePage,
    aboutPage,
    registerPagePath,
    usersPage
};
