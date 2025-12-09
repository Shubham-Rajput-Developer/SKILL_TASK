import React, { useState, useEffect, useCallback } from 'react';
import { useAudio } from '../../hooks/useAudio';
import PlayControls from './PlayControls';
import TrackInfo from './TrackInfo';
import Visualizer from '../Visualizer/Visualizer';
import SeekBar from './SeekBar';
import VolumeControl from './VolumeControl';
import './Player.css';

const Player = ({ isMobile, showSidebar, setShowSidebar, onThemeToggle, theme }) => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    allTracks,
    loadTrack,
    togglePlayPause,
    seek,
    audioRef,
    setCurrentTab,
    currentTab,
    isFavorite,
    addFavorite,
  } = useAudio();

  const [canvasRef, setCanvasRef] = useState(null);

  // Initialize player with first track
  useEffect(() => {
    if (!currentTrack && allTracks.length > 0) {
      loadTrack(allTracks[0]);
    }
  }, [allTracks, currentTrack, loadTrack]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.target === document.body || e.target === document.documentElement) {
        switch (e.code) {
          case 'Space':
            e.preventDefault();
            togglePlayPause();
            break;
          case 'ArrowRight':
            e.preventDefault();
            handleNext();
            break;
          case 'ArrowLeft':
            e.preventDefault();
            handlePrevious();
            break;
          default:
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [togglePlayPause]);

  const handleNext = useCallback(() => {
    if (!currentTrack || !allTracks.length) return;
    const currentIndex = allTracks.findIndex((t) => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % allTracks.length;
    loadTrack(allTracks[nextIndex]);
  }, [currentTrack, allTracks, loadTrack]);

  const handlePrevious = useCallback(() => {
    if (!currentTrack || !allTracks.length) return;
    const currentIndex = allTracks.findIndex((t) => t.id === currentTrack.id);
    const prevIndex = currentIndex === 0 ? allTracks.length - 1 : currentIndex - 1;
    loadTrack(allTracks[prevIndex]);
  }, [currentTrack, allTracks, loadTrack]);

  if (!currentTrack) {
    return <div className="player player--loading">Loading...</div>;
  }

  return (
    <div className="player">
      {isMobile && (
        <button
          className="menu-button"
          onClick={() => setShowSidebar(!showSidebar)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M3 12h18M3 6h18M3 18h18" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      )}

      <button
        className="theme-button"
        onClick={onThemeToggle}
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>

      <div className="player-content">
        <div className="player-main">
          <TrackInfo track={currentTrack} isFavorite={isFavorite(currentTrack.id)} onFavoriteClick={() => addFavorite(currentTrack)} />

          <Visualizer
            isPlaying={isPlaying}
            audioRef={audioRef}
            onCanvasReady={setCanvasRef}
          />

          <div className="player-controls-section">
            <SeekBar
              currentTime={currentTime}
              duration={duration}
              onSeek={seek}
            />

            <PlayControls
              isPlaying={isPlaying}
              onPlayPause={togglePlayPause}
              onNext={handleNext}
              onPrevious={handlePrevious}
              currentTrackIndex={allTracks.findIndex((t) => t.id === currentTrack.id)}
              totalTracks={allTracks.length}
            />

            <VolumeControl audioRef={audioRef} />
          </div>

          <div className="player-tabs">
            {['all', 'favorites', 'recent'].map((tab) => (
              <button
                key={tab}
                className={`tab-button ${currentTab === tab ? 'active' : ''}`}
                onClick={() => setCurrentTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;
