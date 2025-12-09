import React from 'react';
import { useAudio } from '../hooks/useAudio';
import TrackList from '../components/Sidebar/TrackList';
import TrackInfo from '../components/Player/TrackInfo';
import PlayControls from '../components/Player/PlayControls';
import SeekBar from '../components/Player/SeekBar';
import VolumeControl from '../components/Player/VolumeControl';
import Visualizer from '../components/Visualizer/Visualizer';
import './RecentPage.css';

const RecentPage = () => {
  const {
    recentlyPlayed,
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    loadTrack,
    togglePlayPause,
    seek,
    audioRef,
    isFavorite,
    addFavorite,
    play,
  } = useAudio();

  const handleNext = () => {
    if (!currentTrack || !recentlyPlayed.length) return;
    const currentIndex = recentlyPlayed.findIndex((t) => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % recentlyPlayed.length;
    loadTrack(recentlyPlayed[nextIndex]);
    if (isPlaying) {
      setTimeout(() => {
        const playPromise = play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(e => console.error('Play error:', e));
        }
      }, 100);
    }
  };

  const handlePrevious = () => {
    if (!currentTrack || !recentlyPlayed.length) return;
    const currentIndex = recentlyPlayed.findIndex((t) => t.id === currentTrack.id);
    const prevIndex = currentIndex === 0 ? recentlyPlayed.length - 1 : currentIndex - 1;
    loadTrack(recentlyPlayed[prevIndex]);
    if (isPlaying) {
      setTimeout(() => {
        const playPromise = play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(e => console.error('Play error:', e));
        }
      }, 100);
    }
  };

  if (recentlyPlayed.length === 0) {
    return (
      <div className="recent-page">
        <div className="empty-state">
          <div className="empty-icon">⏱️</div>
          <h2>No Recently Played</h2>
          <p>Start playing tracks to see your history here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="recent-page">
      <div className="recent-container">
        <div className="recent-left">
          <div className="recent-player">
            {currentTrack && (
              <>
                <div className="recent-header">
                  <h2>⏱️ Recently Played</h2>
                  <span className="recent-count">{recentlyPlayed.length} Tracks</span>
                </div>
                <TrackInfo
                  track={currentTrack}
                  isFavorite={isFavorite(currentTrack.id)}
                  onFavoriteClick={() => addFavorite(currentTrack)}
                />
                <Visualizer
                  isPlaying={isPlaying}
                  audioRef={audioRef}
                  onCanvasReady={() => {}}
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
                    currentTrackIndex={recentlyPlayed.findIndex((t) => t.id === currentTrack.id)}
                    totalTracks={recentlyPlayed.length}
                  />
                  <VolumeControl audioRef={audioRef} />
                </div>
              </>
            )}
          </div>
        </div>

        <div className="recent-right">
          <div className="recent-list-header">
            <h3>Your History</h3>
          </div>
          <div className="recent-tracks">
            <TrackList
              tracks={recentlyPlayed}
              currentTrack={currentTrack}
              onSelectTrack={loadTrack}
              onToggleFavorite={addFavorite}
              isFavoriteFn={isFavorite}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentPage;
