require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const router = require('./routes/routes.js');

const mongoString = 'mongodb://127.0.0.1:27018/spotify';
if (process.env.DATABASE_URL && process.env.DATABASE_URL !== mongoString) {
    throw new Error('This demo accepts only the local database in .env.example.');
}
const app = express();
const origins = new Set(['http://127.0.0.1:3101', 'http://localhost:3101']);
app.use((req, res, next) => {
    if (req.headers.origin && !origins.has(req.headers.origin)) return res.sendStatus(403);
    next();
});
app.use(cors({ origin: [...origins] }));
app.use(express.json({ limit: '16kb' }));
app.use('/', router);

mongoose.connect(mongoString, { serverSelectionTimeoutMS: 5000 }).then(() => {
    app.listen(3000, '127.0.0.1', () => console.log('SimpleSpotify on 127.0.0.1:3000'));
}).catch(() => {
    console.error('Start local MongoDB on port 27018.');
    process.exitCode = 1;
});
