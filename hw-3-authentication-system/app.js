const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 8000;

app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
    secret: 'secret-key',       
    resave: false,
    saveUninitialized: false,     
    cookie: {
        secure: false,           
        httpOnly: true,       
        sameSite: 'lax'           
    }
}));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'images')));

function protectedLogin(req, res, next) {
    if (req.session && req.session.user) {
        return next();
    } else {
        return res.redirect('/auth/login');
    }
}

// Routes
app.get('/', (req, res) => {
    res.render('home', { user: req.session.user });
});

app.get('/dashboard', protectedLogin, (req, res) => {
    res.render('dashboard', { user: req.session.user });
});

const authRoutes = require('./auth');
app.use('/auth', authRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});