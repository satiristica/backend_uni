const express = require('express');
const path = require('path');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded(
    {
    extended: false
    }  
));

app.use(userRoutes);

app.use((req, res) => {
    res.status(404).type('text/plain').send('Page not found');
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
