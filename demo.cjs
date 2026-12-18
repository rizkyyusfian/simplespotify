const mongoose = require('mongoose');
const Playlist = require('./models/playlist');

async function seed() {
    await mongoose.connect('mongodb://127.0.0.1:27018/spotify', {serverSelectionTimeoutMS: 5000});
    for (const [title, artist, playCount] of [
        ['Night Ferry', 'Mira & The Tides', 24],
        ['Warm Static', 'Layar', 16],
        ['Orchid Radio', 'Studio Senja', 8],
        ['Last Train to Bandung', 'Nusa Quartet', 5],
    ]) {
        if (!await Playlist.exists({title})) {
            await Playlist.create({title, artist, playCount, url: 'https://example.org/#' + encodeURIComponent(title)});
        }
    }
}

seed().catch(error => { console.error(error.message); process.exitCode = 1; }).finally(() => mongoose.disconnect());
