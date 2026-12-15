const userModel = require('../models/userModel');
const pages = require('../views/pages');

function showHome(req, res) {
    return res.send(pages.homePage());
}

function showAbout(req, res) {
    return res.send(pages.aboutPage());
}

function showRegister(req, res) {
    return res.sendFile(pages.registerPagePath);
}

function registerUser(req, res) {
    const { username, email } = req.body ?? {};

    if (!userModel.isValidUsername(username)) {
        return res.status(400).type('text/plain').send('Invalid username');
    }

    if (!userModel.isValidEmail(email)) {
        return res.status(400).type('text/plain').send('Invalid email');
    }

    if (userModel.usernameExists(username)) {
        return res.status(409).type('text/plain').send('Username already exists');
    }

    userModel.addUser(username, email);
    return res.status(201).type('text/plain').send('Registration successful');
}

function showUsers(req, res) {
    const users = userModel.readUsers();

    if (users === null) {
        return res.send('No users yet');
    }

    return res.send(pages.usersPage(users));
}

module.exports = {
    showHome,
    showAbout,
    showRegister,
    registerUser,
    showUsers
};
