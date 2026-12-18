# Simplespotify

## Simple Spotify playlist server for Homework Module 2.3 on GIGIH 3.0

>Continuing the previous session's homework with this additional rule: <br>
>1. Make playlist as a model<br>
>2. Track song play count in the playlist<br>
>3. Add a feature to Get the list of songs to be sorted by most played

## Local showcase

Pair this API with [the React interface](https://github.com/rizkyyusfian/spotify-clone-react) on port 3101. Use Node 24 and a dedicated local MongoDB instance bound to 127.0.0.1 on port 27018. The following commands assume a fresh checkout. Keep any existing .env private and verify that it points to the local demo database.

```sh
test -e .env || cp .env.example .env
npm ci
node demo.cjs
node index.js
```

The optional seed script only accesses the local database and skips existing titles. Run this prototype on loopback with synthetic data only.

Four fictional tracks illustrate the play-count ranking. A play increments a counter by song title. Titles must be distinct. The API is unauthenticated and does not serve audio.

## API examples

Test the server API using Postman with these URLs:<br>

Add a song to the playlist using HTTP `POST` method:
```
http://127.0.0.1:3000/playlist
```
Get all songs in the playlist (sorted by play counter) using HTTP `GET` method:
```
http://127.0.0.1:3000/playlist
http://127.0.0.1:3000/playlist?sort=most-played
```
Play a song in the playlist based on the song title using HTTP `POST` method:
```
http://127.0.0.1:3000/playlist/play
```
HTTP `Body` using JSON:
```
{  "title": "Song Title" }
```
---

The API accepts only the local MongoDB database in .env.example. Browser access is restricted to the paired UI on port 3101. There is no authentication. Keep this demo on loopback.

## Author

Muhammad Rizky Yusfian Yusuf ([@rizkyyusfian](https://github.com/rizkyyusfian)). [MIT](LICENSE) covers original contributions only. Third-party assets, datasets and dependencies retain their own terms.
