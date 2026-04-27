const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// 1. SERVE STATIC FILES
// This connects your HTML to the /css/style.css and /js/main.js files
app.use(express.static(path.join(__dirname, 'public')));

// 2. NAVIGATION ROUTES
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/services', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'services.html'));
});

app.get('/gallery', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'gallery.html'));
});

app.get('/reviews', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'reviews.html'));
});

app.get('/projects', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'projects.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// 3. PROFESSIONAL 404 ERROR HANDLER
// This ensures that if a user mistypes a URL, they see a branded error page
app.use((req, res) => {
    res.status(404).send(`
        <div style="text-align:center; padding:100px; font-family: 'Inter', sans-serif;">
            <h1 style="color:#d4af37; font-size:4rem; margin:0;">404</h1>
            <h2 style="text-transform:uppercase; letter-spacing:2px;">Page Not Found</h2>
            <p style="color:#666;">The craftsmanship you are looking for is elsewhere.</p>
            <a href="/" style="color:#111; font-weight:bold; text-decoration:none; border-bottom:2px solid #d4af37; padding-bottom:5px;">Return to Trizone Home</a>
        </div>
    `);
});

// 4. START SERVER
app.listen(port, () => {
    console.log(`\n-------------------------------------------`);
    console.log(`  TRIZONE CARPENTRY SERVER IS ONLINE`);
    console.log(`  Local URL: http://localhost:${port}`);
    console.log(`-------------------------------------------\n`);
});
