# Assignment 1 - Server-Side Programming Fundamentals with Node.js

This three-part assignment is for a university backend development course. It builds a registration app with Node.js and Express that saves usernames and emails to a text file.

## Requirements and setup

Node.js 18+ and npm. Open a terminal in the project folder containing package.json and run
`
npm install
`

## Run each part

| Part | How to run it |
|---|---|
| 1. Node.js setup | Run node -v and npm -v to check the installation. Run node index.js to print Hello. |
| 2. Registration form | Open public/register.html in a browser to view the form. |
| 3. File operations | Run node files.js to write, read, and append to practice.txt, count its lines, and demonstrate the ENOENT error. |
| 4. Basic HTTP server | Run node server.js and visit http://localhost:3000. |
| 5. HTTP server with registration | Run node server-files.js and visit http://localhost:3000/register. |
| 6. Express server | Run node express-server.js and visit http://localhost:3000. |
| 7. Express MVC server | Run npm start and visit http://localhost:3000. |
| 8. README | Open README.md to view the project instructions. |

The servers for Parts 4–7 all use port 3000. Stop the current server with Ctrl+C before starting another one.

## Routes

| Method | Address | Result |
|---|---|---|
| GET | / | 200 - Displays the home page. |
| GET | /about | 200 - Displays the group members. |
| GET | /register | 200 - Displays the registration form. |
| GET | /style.css | 200 - Serves the registration form stylesheet. |
| POST | /register | 201 for a successful registration, 400 for invalid input, or 409 for a duplicate username. |
| GET | /users | 200 - Displays registered users in a table, or shows No users yet when users.txt is missing. |
| Any | Unknown address | 404 - Returns Page not found. |

## Validation and storage

- A username must be 3–20 characters long and contain only letters A–Z or a–z, digits, or underscores.
- An email must contain @ and cannot contain commas or line breaks.
- Usernames must be unique. The duplicate check is case-sensitive.

The server stores one registration per line in users.txt using the format username,email. The first successful registration creates the file if it is missing. Each later registration appends a new line.

student_1,student1@example.com
student_2,student2@example.com
