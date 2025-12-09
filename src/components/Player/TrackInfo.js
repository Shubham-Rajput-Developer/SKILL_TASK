import React, { useState, useEffect } from 'react';
import './TrackInfo.css';

const TrackInfo = ({ track, isFavorite, onFavoriteClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="track-info">
      <div className="track-thumbnail-container">
        {!imageLoaded && <div className="thumbnail-loader"></div>}
        <img
          src={track.thumbnail}
          alt={track.title}
          className={`track-thumbnail ${imageLoaded ? 'loaded' : ''}`}
          onLoad={() => setImageLoaded(true)}
        />
        <button
          className={`favorite-button ${isFavorite ? 'active' : ''}`}
          onClick={onFavoriteClick}
          aria-label="Add to favorites"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
      </div>

      <div className="track-details">
        <h1 className="track-title">{track.title}</h1>
        <p className="track-artist">{track.artistName}</p>
      </div>
    </div>
  );
};

export default TrackInfo;
