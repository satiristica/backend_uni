const fs = require('fs');
const path = require('path');

const usersPath = path.join(__dirname, '..', 'users.txt');

function isValidUsername(username) {
    return typeof username === 'string'
        && /^[a-zA-Z0-9_]{3,20}$/.test(username);
}

function isValidEmail(email) {
    return typeof email === 'string'
        && email.includes('@')
        && !/[,\r\n]/.test(email);
}

function readUsers() {
    let data;

    try {
        data = fs.readFileSync(usersPath, 'utf8');
    } catch (error) {
        if (error.code === 'ENOENT') {
            return null;
        }

        throw error;
    }

    return data.split('\n')
        .filter(line => line.trim() !== '')
        .map(line => {
            const [username, email] = line.split(',');
            return { username, email };
        });
}

function usernameExists(username) {
    const users = readUsers();
    return users !== null && users.some(user => user.username === username);
}

function addUser(username, email) {
    fs.appendFileSync(usersPath, `${username},${email}\n`);
}

module.exports = {
    isValidUsername,
    isValidEmail,
    readUsers,
    usernameExists,
    addUser
};
