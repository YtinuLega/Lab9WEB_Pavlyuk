const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
    res.send(`
        <h1>Лабораторна робота №10. Павлюк, Група 303-ТН</h1>
        <h2>Оберіть технологію верстки:</h2>
        <ul>
            <li><a href="/float">1. Макет на Float</a></li>
            <li><a href="/flex">2. Макет на Flexbox</a></li>
            <li><a href="/grid">3. Макет на Grid Layout</a></li>
        </ul>
    `);
});

app.get('/float', (req, res) => {
    res.sendFile(path.join(__dirname, 'PavlyukLab10-1.html'));
});

app.get('/flex', (req, res) => {
    res.sendFile(path.join(__dirname, 'PavlyukLab10-2.html'));
});

app.get('/grid', (req, res) => {
    res.sendFile(path.join(__dirname, 'PavlyukLab10-3.html'));
});

app.listen(PORT, () => {
    console.log(`Сервер запущено: http://localhost:${PORT}`);
    console.log(`Натисніть Ctrl+C щоб зупинити.`);
});