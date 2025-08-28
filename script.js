// Piano Website JavaScript

// Audio Context and Oscillators
let audioContext;
let oscillators = {};
let gainNodes = {};
let currentOctave = 4;
let volume = 0.7;
let metronomeActive = false;
let metronomeInterval;
let isPlayingSong = false;
let songQueue = [];

// Note frequencies (C4 = 261.63 Hz)
const noteFrequencies = {
    'C': 261.63, 'C#': 277.18, 'D': 293.66, 'D#': 311.13,
    'E': 329.63, 'F': 349.23, 'F#': 369.99, 'G': 392.00,
    'G#': 415.30, 'A': 440.00, 'A#': 466.16, 'B': 493.88
};

// Keyboard mapping
const keyMap = {
    'a': 'C', 'w': 'C#', 's': 'D', 'e': 'D#', 'd': 'E',
    'f': 'F', 't': 'F#', 'g': 'G', 'y': 'G#', 'h': 'A',
    'u': 'A#', 'j': 'B'
};

// Song definitions
const songs = {
    'twinkle': {
        name: 'Twinkle Twinkle Little Star',
        notes: [
            { note: 'C', duration: 500 }, { note: 'C', duration: 500 },
            { note: 'G', duration: 500 }, { note: 'G', duration: 500 },
            { note: 'A', duration: 500 }, { note: 'A', duration: 500 },
            { note: 'G', duration: 1000 },
            { note: 'F', duration: 500 }, { note: 'F', duration: 500 },
            { note: 'E', duration: 500 }, { note: 'E', duration: 500 },
            { note: 'D', duration: 500 }, { note: 'D', duration: 500 },
            { note: 'C', duration: 1000 }
        ]
    },
    'happy-birthday': {
        name: 'Happy Birthday',
        notes: [
            { note: 'C', duration: 400 }, { note: 'C', duration: 400 },
            { note: 'D', duration: 800 }, { note: 'C', duration: 800 },
            { note: 'F', duration: 800 }, { note: 'E', duration: 1000 },
            { note: 'C', duration: 400 }, { note: 'C', duration: 400 },
            { note: 'D', duration: 800 }, { note: 'C', duration: 800 },
            { note: 'G', duration: 800 }, { note: 'F', duration: 1000 },
            { note: 'C', duration: 400 }, { note: 'C', duration: 400 },
            { note: 'C', duration: 800 }, { note: 'A', duration: 800 },
            { note: 'F', duration: 800 }, { note: 'E', duration: 800 },
            { note: 'D', duration: 1000 }, { note: 'A#', duration: 400 },
            { note: 'A#', duration: 400 }, { note: 'A', duration: 800 },
            { note: 'F', duration: 800 }, { note: 'G', duration: 800 },
            { note: 'F', duration: 1000 }
        ]
    },
    'fur-elise': {
        name: 'Für Elise (Simplified)',
        notes: [
            { note: 'E', duration: 300 }, { note: 'D#', duration: 300 },
            { note: 'E', duration: 300 }, { note: 'D#', duration: 300 },
            { note: 'E', duration: 300 }, { note: 'B', duration: 300 },
            { note: 'D', duration: 300 }, { note: 'C', duration: 300 },
            { note: 'A', duration: 600 }, { note: 'C', duration: 300 },
            { note: 'E', duration: 300 }, { note: 'A', duration: 300 },
            { note: 'B', duration: 600 }, { note: 'E', duration: 300 },
            { note: 'G#', duration: 300 }, { note: 'B', duration: 300 },
            { note: 'C', duration: 600 }
        ]
    },
    'ode-to-joy': {
        name: 'Ode to Joy',
        notes: [
            { note: 'E', duration: 400 }, { note: 'E', duration: 400 },
            { note: 'F', duration: 400 }, { note: 'G', duration: 400 },
            { note: 'G', duration: 400 }, { note: 'F', duration: 400 },
            { note: 'E', duration: 400 }, { note: 'D', duration: 400 },
            { note: 'C', duration: 400 }, { note: 'C', duration: 400 },
            { note: 'D', duration: 400 }, { note: 'E', duration: 400 },
            { note: 'E', duration: 400 }, { note: 'D', duration: 400 },
            { note: 'D', duration: 800 }, { note: 'E', duration: 400 },
            { note: 'E', duration: 400 }, { note: 'F', duration: 400 },
            { note: 'G', duration: 400 }, { note: 'G', duration: 400 },
            { note: 'F', duration: 400 }, { note: 'E', duration: 400 },
            { note: 'D', duration: 400 }, { note: 'C', duration: 400 },
            { note: 'C', duration: 400 }, { note: 'D', duration: 400 },
            { note: 'E', duration: 400 }, { note: 'D', duration: 400 },
            { note: 'C', duration: 400 }, { note: 'C', duration: 800 }
        ]
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeAudio();
    setupEventListeners();
    setupNavigation();
    setupMobileMenu();
});

// Initialize Web Audio API
function initializeAudio() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        console.log('Audio context initialized successfully');
    } catch (error) {
        console.error('Web Audio API not supported:', error);
        showNotification('Web Audio API not supported in your browser', 'error');
    }
}

// Setup all event listeners
function setupEventListeners() {
    // Piano key clicks
    document.querySelectorAll('.key').forEach(key => {
        key.addEventListener('mousedown', () => playNote(key.dataset.note));
        key.addEventListener('mouseup', () => stopNote(key.dataset.note));
        key.addEventListener('mouseleave', () => stopNote(key.dataset.note));
        
        // Touch events for mobile
        key.addEventListener('touchstart', (e) => {
            e.preventDefault();
            playNote(key.dataset.note);
        });
        key.addEventListener('touchend', (e) => {
            e.preventDefault();
            stopNote(key.dataset.note);
        });
    });

    // Keyboard events
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);

    // Volume control
    const volumeSlider = document.getElementById('volume');
    volumeSlider.addEventListener('input', (e) => {
        volume = e.target.value / 100;
        document.getElementById('volume-value').textContent = e.target.value + '%';
        updateVolume();
    });

    // Octave control
    const octaveSelect = document.getElementById('octave');
    octaveSelect.addEventListener('change', (e) => {
        currentOctave = parseInt(e.target.value);
    });

    // Metronome
    const metronomeBtn = document.getElementById('metronome');
    metronomeBtn.addEventListener('click', toggleMetronome);
}

// Handle keyboard key down
function handleKeyDown(e) {
    if (e.repeat) return; // Prevent key repeat
    
    const key = e.key.toLowerCase();
    if (keyMap[key]) {
        const note = keyMap[key];
        playNote(note);
        
        // Visual feedback
        const keyElement = document.querySelector(`[data-key="${key}"]`);
        if (keyElement) {
            keyElement.classList.add('active');
        }
    }
}

// Handle keyboard key up
function handleKeyUp(e) {
    const key = e.key.toLowerCase();
    if (keyMap[key]) {
        const note = keyMap[key];
        stopNote(note);
        
        // Remove visual feedback
        const keyElement = document.querySelector(`[data-key="${key}"]`);
        if (keyElement) {
            keyElement.classList.remove('active');
        }
    }
}

// Play a note
function playNote(note) {
    if (!audioContext || isPlayingSong) return;
    
    const frequency = getNoteFrequency(note, currentOctave);
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    oscillator.type = 'sine';
    
    // Envelope
    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 2);
    
    oscillators[note] = oscillator;
    gainNodes[note] = gainNode;
    
    // Visual feedback
    const keyElement = document.querySelector(`[data-note="${note}"]`);
    if (keyElement) {
        keyElement.classList.add('active');
    }
}

// Stop a note
function stopNote(note) {
    if (oscillators[note]) {
        const gainNode = gainNodes[note];
        if (gainNode) {
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);
        }
        delete oscillators[note];
        delete gainNodes[note];
    }
    
    // Remove visual feedback
    const keyElement = document.querySelector(`[data-note="${note}"]`);
    if (keyElement) {
        keyElement.classList.remove('active');
    }
}

// Get frequency for a note and octave
function getNoteFrequency(note, octave) {
    const baseFreq = noteFrequencies[note];
    const octaveMultiplier = Math.pow(2, octave - 4);
    return baseFreq * octaveMultiplier;
}

// Update volume for all active notes
function updateVolume() {
    Object.values(gainNodes).forEach(gainNode => {
        gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
    });
}

// Toggle metronome
function toggleMetronome() {
    const metronomeBtn = document.getElementById('metronome');
    
    if (metronomeActive) {
        clearInterval(metronomeInterval);
        metronomeActive = false;
        metronomeBtn.classList.remove('active');
        metronomeBtn.innerHTML = '<i class="fas fa-clock"></i> Metronome';
    } else {
        metronomeActive = true;
        metronomeBtn.classList.add('active');
        metronomeBtn.innerHTML = '<i class="fas fa-stop"></i> Stop';
        
        // Start metronome at 120 BPM
        const interval = 60000 / 120; // 120 BPM
        metronomeInterval = setInterval(() => {
            playMetronomeClick();
        }, interval);
    }
}

// Play metronome click
function playMetronomeClick() {
    if (!audioContext) return;
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Play a song
function playSong(songId) {
    if (isPlayingSong) {
        stopSong();
        return;
    }
    
    const song = songs[songId];
    if (!song) return;
    
    isPlayingSong = true;
    songQueue = [...song.notes];
    
    // Update button text
    const button = document.querySelector(`[data-song="${songId}"] .play-song-btn`);
    button.innerHTML = '<i class="fas fa-stop"></i> Stop';
    
    playNextNote();
}

// Play next note in song
function playNextNote() {
    if (!isPlayingSong || songQueue.length === 0) {
        stopSong();
        return;
    }
    
    const noteData = songQueue.shift();
    playNote(noteData.note);
    
    setTimeout(() => {
        playNextNote();
    }, noteData.duration);
}

// Stop song playback
function stopSong() {
    isPlayingSong = false;
    songQueue = [];
    
    // Reset all song buttons
    document.querySelectorAll('.play-song-btn').forEach(btn => {
        btn.innerHTML = '<i class="fas fa-play"></i> Play';
    });
}

// Navigation functions
function setupNavigation() {
    // Smooth scrolling for navigation links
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
    
    // Active navigation highlighting
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Mobile menu setup
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Scroll to piano section
function scrollToPiano() {
    const pianoSection = document.getElementById('piano');
    pianoSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        ${type === 'error' ? 'background: #ef4444;' : 'background: #6366f1;'}
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to song cards
    document.querySelectorAll('.song-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click ripple effect to piano keys
    document.querySelectorAll('.key').forEach(key => {
        key.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(99, 102, 241, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add ripple animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    // Scroll-based animations can be added here
}, 16)); // ~60fps

console.log('Virtual Piano loaded successfully! 🎹');
