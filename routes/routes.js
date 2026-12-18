const router = require('express').Router();
const Playlist = require('../models/playlist.js');

router.get('/', (req, res) => res.json({ message: 'SimpleSpotify' }));

function validText(value) {
    return typeof value === 'string' && value.trim().length > 0 && value.length <= 200;
}

router.post('/playlist', async (req, res) => {
    const { title, artist, url } = req.body || {};
    if (!validText(title) || !validText(artist) || typeof url !== 'string' ||
        url.length > 2048 || !URL.canParse(url) || !['http:', 'https:'].includes(new URL(url).protocol)) {
        return res.status(400).json({ error: 'Provide a title, artist and HTTP or HTTPS link.' });
    }
    try {
        await Playlist.create({ title: title.trim(), artist: artist.trim(), url });
        res.status(201).json({ message: 'Song added to the playlist' });
    } catch {
        res.status(500).json({ error: 'Could not save track.' });
    }
});

router.get('/playlist', async (req, res) => {
    try {
        const songs = Playlist.find();
        if (req.query.sort === 'most-played') songs.sort({ playCount: -1 });
        res.json(await songs);
    } catch {
        res.status(500).json({ error: 'Could not read playlist.' });
    }
});

router.post('/playlist/play', async (req, res) => {
    const title = req.body?.title;
    if (!validText(title)) return res.status(400).json({ error: 'Provide a title.' });
    try {
        const song = await Playlist.findOneAndUpdate({ title: title.trim() }, { $inc: { playCount: 1 } });
        if (!song) return res.status(404).json({ error: 'Song not found in the playlist' });
        res.json({ message: 'Now playing: ' + song.title });
    } catch {
        res.status(500).json({ error: 'Could not count play.' });
    }
});
module.exports = router;
