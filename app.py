from flask import Flask, render_template, jsonify, request
import json
import random

app = Flask(__name__)

# Sample music data
MUSIC_DATABASE = [
    {
        "id": 1,
        "title": "Neon Dreams",
        "artist": "Synthwave Collective",
        "genre": "Synthwave",
        "duration": "4:23",
        "bpm": 128,
        "year": 2023,
        "cover": "https://picsum.photos/seed/neon/400/400",
        "audio_preview": ""
    },
    {
        "id": 2,
        "title": "Midnight Jazz",
        "artist": "Blue Note Trio",
        "genre": "Jazz",
        "duration": "5:47",
        "bpm": 92,
        "year": 2022,
        "cover": "https://picsum.photos/seed/jazz/400/400",
        "audio_preview": ""
    },
    {
        "id": 3,
        "title": "Electric Pulse",
        "artist": "Bass Frontier",
        "genre": "Electronic",
        "duration": "3:55",
        "bpm": 140,
        "year": 2024,
        "cover": "https://picsum.photos/seed/electric/400/400",
        "audio_preview": ""
    },
    {
        "id": 4,
        "title": "Acoustic Sunrise",
        "artist": "The Wanderers",
        "genre": "Folk",
        "duration": "4:12",
        "bpm": 78,
        "year": 2023,
        "cover": "https://picsum.photos/seed/sunrise/400/400",
        "audio_preview": ""
    },
    {
        "id": 5,
        "title": "Heavy Thunder",
        "artist": "Crimson Steel",
        "genre": "Rock",
        "duration": "6:01",
        "bpm": 165,
        "year": 2021,
        "cover": "https://picsum.photos/seed/thunder/400/400",
        "audio_preview": ""
    },
    {
        "id": 6,
        "title": "Lo-fi Beats",
        "artist": "Chill Study",
        "genre": "Lo-Fi",
        "duration": "2:48",
        "bpm": 85,
        "year": 2024,
        "cover": "https://picsum.photos/seed/lofi/400/400",
        "audio_preview": ""
    }
]

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/tracks')
def get_tracks():
    genre = request.args.get('genre', None)
    if genre and genre != 'all':
        filtered_tracks = [track for track in MUSIC_DATABASE if track['genre'].lower() == genre.lower()]
        return jsonify(filtered_tracks)
    return jsonify(MUSIC_DATABASE)

@app.route('/api/track/<int:track_id>')
def get_track(track_id):
    track = next((t for t in MUSIC_DATABASE if t['id'] == track_id), None)
    if track:
        return jsonify(track)
    return jsonify({"error": "Track not found"}), 404

@app.route('/api/random')
def random_track():
    track = random.choice(MUSIC_DATABASE)
    return jsonify(track)

@app.route('/api/genres')
def get_genres():
    genres = list(set([track['genre'] for track in MUSIC_DATABASE]))
    return jsonify(sorted(genres))

if __name__ == '__main__':
    app.run(debug=True, port=5000)
