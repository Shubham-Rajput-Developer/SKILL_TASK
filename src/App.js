import React, { useState, useEffect } from 'react';
import { useAudio } from './hooks/useAudio';
import { DUMMY_TRACKS } from './utils/constants';
import AudioProvider from './context/AudioContext';
import MainLayout from './pages/MainLayout';
import './App.css';

const AppContent = () => {
  const { setAllTracks, setFavorites } = useAudio();
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    // Initialize tracks
    const tracksWithFavorites = DUMMY_TRACKS.map((track) => ({
      ...track,
      isFavorite: false
    }));
    setAllTracks(tracksWithFavorites);

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    applyTheme(savedTheme);
  }, [setAllTracks, setFavorites]);

  const applyTheme = (themeName) => {
    if (themeName === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
  };

  return (
    <div className="app">
      <MainLayout theme={theme} onThemeToggle={toggleTheme} />
    </div>
  );
};

export default function App() {
  return (
    <AudioProvider>
      <AppContent />
    </AudioProvider>
  );
}
