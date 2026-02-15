# Rhythm Reveal - Music Discovery Web Application

A bold, visually striking music discovery web application built with Python Flask, HTML, CSS, and JavaScript. Features a distinctive design with animated visualizations, genre filtering, and an immersive track exploration experience.

## 🎵 Features

- **Dynamic Music Library**: Browse through a curated collection of tracks across multiple genres
- **Genre Filtering**: Filter tracks by genre (Synthwave, Jazz, Electronic, Folk, Rock, Lo-Fi)
- **Track Details Modal**: View comprehensive information about each track including BPM, duration, year, and genre
- **Random Discovery**: Get random track recommendations with a single click
- **Animated Visualizations**: Wave animations, waveform bars, and smooth transitions throughout
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Bold Aesthetic**: Unique design using Bebas Neue and Archivo fonts with gradient accents and grain texture

## 🎨 Design Highlights

- **Typography**: Distinctive combination of Bebas Neue (display) and Archivo (body) fonts
- **Color Palette**: Dark theme with neon accent colors (pink, cyan, orange)
- **Animations**: Smooth transitions, wave motion, pulsing effects, and staggered card reveals
- **Visual Effects**: Grain overlay texture, gradient backgrounds, animated waveforms
- **Interactive Elements**: Hover effects, modal transitions, and parallax scrolling

## 🚀 Installation & Setup

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

### Step 1: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 2: Run the Application

```bash
python app.py
```

The application will start on `http://localhost:5000`

### Step 3: Open in Browser

Navigate to `http://localhost:5000` in your web browser to view the application.

## 📁 Project Structure

```
rhythm-reveal/
├── app.py                      # Flask application with API endpoints
├── requirements.txt            # Python dependencies
├── templates/
│   └── index.html             # Main HTML template
├── static/
│   ├── css/
│   │   └── style.css          # All styles and animations
│   └── js/
│       └── app.js             # Client-side JavaScript functionality
└── README.md                  # This file
```

## 🎯 API Endpoints

- `GET /` - Main application page
- `GET /api/tracks` - Get all tracks (supports `?genre=` query parameter)
- `GET /api/track/<id>` - Get specific track details
- `GET /api/random` - Get a random track
- `GET /api/genres` - Get list of all available genres

## 🎨 Customization

### Adding New Tracks

Edit the `MUSIC_DATABASE` list in `app.py`:

```python
{
    "id": 7,
    "title": "Your Track Title",
    "artist": "Artist Name",
    "genre": "Genre",
    "duration": "3:45",
    "bpm": 120,
    "year": 2024,
    "cover": "https://picsum.photos/seed/yourtrack/400/400",
    "audio_preview": ""
}
```

### Changing Colors

Modify CSS variables in `static/css/style.css`:

```css
:root {
    --color-bg-dark: #0a0a0f;
    --color-accent-1: #ff3366;  /* Primary accent */
    --color-accent-2: #00ffaa;  /* Secondary accent */
    --color-accent-3: #ffaa00;  /* Tertiary accent */
}
```

### Modifying Animations

Animation timings and effects can be adjusted in the CSS file. Key animations include:
- `waveMove` - Hero section wave animation
- `pulse` - Pulsing circle effect
- `waveformPulse` - Track detail waveform bars
- `fadeInUp` - Card entrance animations

## 🌟 Features in Detail

### Navigation
- **Discover**: Browse all tracks
- **Library**: View your collection (currently shows all tracks)
- **Random**: Get a random track suggestion

### Track Cards
- Display album cover with hover zoom effect
- Show BPM indicator badge
- Display title, artist, genre, and duration
- Smooth hover animations with colored border accent
- Click to view detailed information

### Track Detail Modal
- Large album cover with play button overlay
- Comprehensive track metadata (genre, BPM, duration, year)
- Animated waveform visualization
- Smooth modal entrance/exit animations

### Filtering
- Genre dropdown filter
- Real-time track filtering
- Empty state handling

## 🛠️ Technologies Used

- **Backend**: Python Flask
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Fonts**: Google Fonts (Bebas Neue, Archivo)
- **Images**: Picsum Photos (placeholder images)
- **Design**: Custom CSS with animations and transitions

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Modern mobile browsers

## 🎓 Learning Resources

This project demonstrates:
- Flask routing and API development
- RESTful API design
- Modern CSS techniques (Grid, Flexbox, CSS Variables)
- JavaScript DOM manipulation and async/await
- Responsive web design principles
- Animation and transition effects
- Modal interactions and state management

## 🔮 Future Enhancements

Potential improvements:
- Audio playback functionality
- User authentication and playlists
- Search functionality
- Favorites/like system
- Integration with real music APIs (Spotify, Apple Music)
- Advanced filtering (BPM range, year, etc.)
- Dark/light theme toggle
- Social sharing features

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs. Suggestions for improvements are welcome!

## 📧 Contact

For questions or feedback about this project, please create an issue in the repository.

---

**Enjoy discovering new music with Rhythm Reveal! 🎵**
