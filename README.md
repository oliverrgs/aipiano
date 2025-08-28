# Virtual Piano Website 🎹

A beautiful, interactive virtual piano website built with HTML, CSS, and JavaScript. Play music directly in your browser with realistic piano sounds and a modern, responsive design.

## Features

### 🎵 Interactive Piano
- **Realistic Piano Sounds**: Uses Web Audio API for high-quality sound synthesis
- **Keyboard Controls**: Play using your computer keyboard (A-J, W-U for black keys)
- **Mouse/Touch Controls**: Click or tap piano keys to play
- **Visual Feedback**: Keys light up when pressed
- **Multiple Octaves**: Switch between octaves 3-6

### 🎼 Built-in Songs
- **Twinkle Twinkle Little Star** - Perfect for beginners
- **Happy Birthday** - The classic birthday song
- **Für Elise** - Beethoven's famous piece (simplified)
- **Ode to Joy** - Beethoven's Symphony No. 9 theme

### 🎛️ Advanced Controls
- **Volume Control**: Adjustable volume slider
- **Metronome**: Built-in metronome at 120 BPM
- **Octave Selection**: Change octaves for different pitch ranges
- **Responsive Design**: Works on desktop, tablet, and mobile devices

### 🎨 Modern Design
- **Beautiful UI**: Modern gradient design with smooth animations
- **Responsive Layout**: Optimized for all screen sizes
- **Smooth Scrolling**: Elegant navigation between sections
- **Interactive Elements**: Hover effects and visual feedback

## How to Use

### Playing the Piano

1. **Keyboard Controls**:
   - White keys: A, S, D, F, G, H, J
   - Black keys: W, E, T, Y, U
   - Press and hold keys to sustain notes

2. **Mouse/Touch Controls**:
   - Click or tap any piano key to play
   - Keys respond to mouse down/up events

3. **Volume and Octave**:
   - Use the volume slider to adjust sound level
   - Select different octaves from the dropdown menu

### Playing Songs

1. Navigate to the "Songs" section
2. Click "Play" on any song card
3. The song will automatically play through the piano
4. Click "Stop" to stop playback

### Using the Metronome

1. Click the "Metronome" button to start
2. The metronome will play at 120 BPM
3. Click "Stop" to turn it off

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Interactive functionality
- **Web Audio API**: Real-time audio synthesis
- **Font Awesome**: Icons and visual elements

### Audio Implementation
- Uses Web Audio API for real-time sound generation
- Sine wave oscillators for clean piano tones
- ADSR envelope for realistic note shaping
- Frequency calculations based on standard musical tuning

### Browser Compatibility
- Chrome 66+
- Firefox 60+
- Safari 14+
- Edge 79+

## File Structure

```
virtual-piano/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Getting Started

1. **Clone or Download** the project files
2. **Open** `index.html` in a modern web browser
3. **Allow Audio** when prompted (required for Web Audio API)
4. **Start Playing**! Use your keyboard or mouse to play the piano

## Customization

### Adding New Songs
To add a new song, edit the `songs` object in `script.js`:

```javascript
const songs = {
    'your-song': {
        name: 'Your Song Name',
        notes: [
            { note: 'C', duration: 500 },
            { note: 'D', duration: 500 },
            // ... more notes
        ]
    }
};
```

### Modifying Piano Sounds
Adjust the audio parameters in the `playNote()` function:
- Change oscillator type (sine, square, sawtooth, triangle)
- Modify envelope settings
- Adjust frequency calculations

### Styling Changes
- Edit `styles.css` to customize colors, fonts, and layout
- Modify CSS variables for consistent theming
- Add new animations and effects

## Performance Notes

- The website uses throttled scroll events for smooth performance
- Audio contexts are created on-demand
- Visual effects are optimized for 60fps
- Mobile touch events are properly handled

## Future Enhancements

Potential features for future versions:
- Recording and playback functionality
- More song library
- Different instrument sounds
- Sheet music display
- MIDI file support
- Social sharing features

## Contributing

Feel free to contribute to this project by:
- Adding new songs
- Improving the UI/UX
- Adding new features
- Fixing bugs
- Optimizing performance

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues:
1. Check browser compatibility
2. Ensure Web Audio API is supported
3. Allow audio permissions when prompted
4. Try refreshing the page

---

**Enjoy making music with your Virtual Piano! 🎵**
