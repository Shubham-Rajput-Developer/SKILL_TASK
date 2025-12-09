import React from 'react';
import './PlayControls.css';

const PlayControls = ({ isPlaying, onPlayPause, onNext, onPrevious }) => {
  return (
    <div className="play-controls">
      <button
        className="control-button prev-button"
        onClick={onPrevious}
        aria-label="Previous track"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 6h2v12H6V6zm3.5 6l8.5 6V6l-8.5 6z" />
        </svg>
      </button>

      <button
        className="control-button play-button"
        onClick={onPlayPause}
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
          </svg>
        ) : (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>

      <button
        className="control-button next-button"
        onClick={onNext}
        aria-label="Next track"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 18h2V6h-2v12zm-11-7l8.5-6v12l-8.5-6z" />
        </svg>
      </button>
    </div>
  );
};

export default PlayControls;
