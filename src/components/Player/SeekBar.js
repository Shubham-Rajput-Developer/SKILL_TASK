import React from 'react';
import { formatTime } from '../../utils/constants';
import './SeekBar.css';

const SeekBar = ({ currentTime, duration, onSeek }) => {
  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    onSeek(percent * duration);
  };

  const percent = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="seek-bar-container">
      <div className="time">{formatTime(currentTime)}</div>
      <div className="seek-bar" onClick={handleClick}>
        <div className="seek-bar-progress" style={{ width: `${percent}%` }}>
          <div className="seek-bar-thumb"></div>
        </div>
      </div>
      <div className="time">{formatTime(duration)}</div>
    </div>
  );
};

export default SeekBar;
