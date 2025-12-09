import React from 'react';
import { formatTime } from '../../utils/constants';
import './TrackList.css';

const TrackList = ({
  tracks,
  currentTrack,
  onSelectTrack,
  onToggleFavorite,
  isFavoriteFn,
}) => {
  return (
    <div className="track-list">
      {tracks.map((track, index) => (
        <div
          key={track.id}
          className={`track-item ${currentTrack?.id === track.id ? 'active' : ''}`}
          onClick={() => onSelectTrack(track)}
          style={{
            animation: `slideInLeft 0.3s ease ${index * 30}ms backwards`,
          }}
        >
          <div className="track-item-thumbnail">
            <img
              src={track.thumbnail}
              alt={track.title}
              className="thumbnail"
              loading="lazy"
            />
            {currentTrack?.id === track.id && (
              <div className="now-playing">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              </div>
            )}
          </div>

          <div className="track-item-info">
            <div className="track-item-title">{track.title}</div>
            <div className="track-item-artist">{track.artistName}</div>
          </div>

          <div className="track-item-duration">{formatTime(track.duration)}</div>

          <button
            className={`track-item-favorite ${isFavoriteFn(track.id) ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(track);
            }}
            aria-label="Toggle favorite"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
};

export default TrackList;
