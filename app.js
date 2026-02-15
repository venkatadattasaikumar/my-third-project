// Global state
let allTracks = [];
let currentFilter = 'all';

// DOM Elements
const tracksGrid = document.getElementById('tracksGrid');
const genreFilter = document.getElementById('genreFilter');
const trackModal = document.getElementById('trackModal');
const modalBackdrop = trackModal.querySelector('.modal-backdrop');
const modalClose = trackModal.querySelector('.modal-close');
const navButtons = document.querySelectorAll('.nav-btn');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadGenres();
    loadTracks();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    genreFilter.addEventListener('change', handleFilterChange);
    modalBackdrop.addEventListener('click', closeModal);
    modalClose.addEventListener('click', closeModal);
    
    navButtons.forEach(btn => {
        btn.addEventListener('click', handleNavClick);
    });
    
    // Close modal on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && trackModal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Load genres for filter
async function loadGenres() {
    try {
        const response = await fetch('/api/genres');
        const genres = await response.json();
        
        genres.forEach(genre => {
            const option = document.createElement('option');
            option.value = genre.toLowerCase();
            option.textContent = genre;
            genreFilter.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading genres:', error);
    }
}

// Load tracks
async function loadTracks(genre = 'all') {
    try {
        const url = genre === 'all' ? '/api/tracks' : `/api/tracks?genre=${genre}`;
        const response = await fetch(url);
        allTracks = await response.json();
        
        displayTracks(allTracks);
    } catch (error) {
        console.error('Error loading tracks:', error);
        tracksGrid.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center; padding: 2rem;">Failed to load tracks. Please try again.</p>';
    }
}

// Display tracks in grid
function displayTracks(tracks) {
    if (tracks.length === 0) {
        tracksGrid.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center; padding: 2rem; grid-column: 1 / -1;">No tracks found for this genre.</p>';
        return;
    }
    
    tracksGrid.innerHTML = tracks.map(track => `
        <div class="track-card" data-track-id="${track.id}">
            <div class="track-cover">
                <img src="${track.cover}" alt="${track.title}">
                <div class="track-bpm">${track.bpm} BPM</div>
            </div>
            <div class="track-info">
                <h3 class="track-title">${track.title}</h3>
                <p class="track-artist">${track.artist}</p>
                <div class="track-details">
                    <span class="track-genre">${track.genre}</span>
                    <span class="track-duration">${track.duration}</span>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add click listeners to track cards
    document.querySelectorAll('.track-card').forEach(card => {
        card.addEventListener('click', () => {
            const trackId = parseInt(card.dataset.trackId);
            showTrackDetail(trackId);
        });
    });
}

// Handle filter change
function handleFilterChange(e) {
    currentFilter = e.target.value;
    loadTracks(currentFilter);
}

// Handle navigation clicks
function handleNavClick(e) {
    const view = e.target.dataset.view;
    
    // Update active state
    navButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Handle different views
    switch(view) {
        case 'discover':
            currentFilter = 'all';
            genreFilter.value = 'all';
            loadTracks();
            break;
        case 'library':
            // For demo purposes, show all tracks
            loadTracks();
            break;
        case 'random':
            loadRandomTrack();
            break;
    }
}

// Load random track
async function loadRandomTrack() {
    try {
        const response = await fetch('/api/random');
        const track = await response.json();
        showTrackDetail(track.id);
    } catch (error) {
        console.error('Error loading random track:', error);
    }
}

// Show track detail modal
async function showTrackDetail(trackId) {
    try {
        const response = await fetch(`/api/track/${trackId}`);
        const track = await response.json();
        
        // Update modal content
        document.getElementById('modalCover').src = track.cover;
        document.getElementById('modalTitle').textContent = track.title;
        document.getElementById('modalArtist').textContent = track.artist;
        document.getElementById('modalGenre').textContent = track.genre;
        document.getElementById('modalBPM').textContent = `${track.bpm} BPM`;
        document.getElementById('modalDuration').textContent = track.duration;
        document.getElementById('modalYear').textContent = track.year;
        
        // Show modal
        trackModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    } catch (error) {
        console.error('Error loading track detail:', error);
    }
}

// Close modal
function closeModal() {
    trackModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add parallax effect to hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-visual');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});
