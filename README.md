# React Music Player

A modern, fully-featured music player built with React featuring responsive design, dynamic gradient backgrounds, smooth animations, and persistent storage.

## Features

- 🎵 **Audio Playback Control**: Play, pause, next, previous, seek functionality
- 📱 **Responsive Design**: Adapts seamlessly from mobile to desktop
- 🎨 **Dynamic Gradients**: Background color changes based on active track cover
- 🔍 **Search Functionality**: Filter tracks by title
- ⭐ **Favorites**: Save favorite tracks to LocalStorage
- 📜 **Recently Played**: Last 10 tracks stored in SessionStorage
- 🎹 **Keyboard Shortcuts**: Space (play/pause), Arrow keys (next/previous)
- 📊 **Audio Visualizer**: Animated equalizer display
- ✨ **Smooth Animations**: Fluid transitions and list loading effects
- 🌓 **Dark/Light Theme**: Toggle between themes
- 🎯 **Clean Architecture**: Well-organized folder structure

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Player/         # Main player controls
│   ├── Sidebar/        # Track list sidebar
│   ├── Visualizer/     # Audio visualizer
│   └── ...
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── context/            # Context API for state management
├── utils/              # Utility functions
├── styles/             # CSS modules and global styles
├── assets/             # Images and audio files
└── App.js              # Main app component
```

## Installation & Setup

1. Navigate to the project directory:

   ```bash
   cd SKILL_TEST
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Dummy Data

The app includes a predefined JSON array of tracks with the following structure:

```json
{
  "id": 1,
  "title": "Song Title",
  "artist": "Artist Name",
  "thumbnail": "image-url",
  "musicUrl": "audio-url",
  "duration": 180
}
```

## Key Features Explained

### 1. Responsive Design

- **Desktop**: Split view with player on left, track list on right
- **Tablet**: Flexible layout with resizable sections
- **Mobile**: Full-screen player with slide-out menu for track list

### 2. Dynamic Background Gradient

Uses the dominant color from the album cover to create an adaptive gradient background that changes smoothly when switching tracks.

### 3. Global Audio Controller

A centralized audio playback controller ensures consistent playback state across all route changes. Music continues playing when navigating between tabs.

### 4. Storage Management

- **LocalStorage**: Favorite tracks persist across sessions
- **SessionStorage**: Recently played tracks reset on browser close

### 5. Search & Filter

Real-time search that filters tracks by title as you type.

### 6. Keyboard Shortcuts

- **Space**: Toggle play/pause
- **→ (Right Arrow)**: Next track
- **← (Left Arrow)**: Previous track

## Technologies Used

- **React 18** - UI library
- **CSS3** - Styling with modules and animations
- **Web Audio API** - Audio visualization
- **LocalStorage/SessionStorage** - Persistent storage
- **Context API** - State management

## Performance Optimizations

- Lazy loading of images
- Memoized components to prevent unnecessary re-renders
- Efficient event listeners with cleanup
- Smooth scrolling implementation with inertia
- Optimized audio visualizer using requestAnimationFrame

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

