import React from 'react';
import { useAudio } from '../hooks/useAudio';
import TrackList from '../components/Sidebar/TrackList';
import TrackInfo from '../components/Player/TrackInfo';
import PlayControls from '../components/Player/PlayControls';
import SeekBar from '../components/Player/SeekBar';
import VolumeControl from '../components/Player/VolumeControl';
import Visualizer from '../components/Visualizer/Visualizer';
import './FavoritesPage.css';

const FavoritesPage = () => {
  const {
    favorites,
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    allTracks,
    loadTrack,
    togglePlayPause,
    seek,
    audioRef,
    isFavorite,
    addFavorite,
    play,
  } = useAudio();

  const handleNext = () => {
    if (!currentTrack || !favorites.length) return;
    const currentIndex = favorites.findIndex((t) => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % favorites.length;
    loadTrack(favorites[nextIndex]);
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
    if (!currentTrack || !favorites.length) return;
    const currentIndex = favorites.findIndex((t) => t.id === currentTrack.id);
    const prevIndex = currentIndex === 0 ? favorites.length - 1 : currentIndex - 1;
    loadTrack(favorites[prevIndex]);
    if (isPlaying) {
      setTimeout(() => {
        const playPromise = play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(e => console.error('Play error:', e));
        }
      }, 100);
    }
  };

  if (favorites.length === 0) {
    return (
      <div className="favorites-page">
        <div className="empty-state">
          <div className="empty-icon">❤️</div>
          <h2>No Favorites Yet</h2>
          <p>Add your favorite tracks to see them here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-page">
      <div className="favorites-container">
        <div className="favorites-left">
          <div className="favorites-player">
            {currentTrack && (
              <>
                <div className="favorites-header">
                  <h2>❤️ Now Playing</h2>
                  <span className="favorites-count">{favorites.length} Liked</span>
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
                    currentTrackIndex={favorites.findIndex((t) => t.id === currentTrack.id)}
                    totalTracks={favorites.length}
                  />
                  <VolumeControl audioRef={audioRef} />
                </div>
              </>
            )}
          </div>
        </div>

        <div className="favorites-right">
          <div className="favorites-list-header">
            <h3>Your Favorites</h3>
          </div>
          <div className="favorites-tracks">
            <TrackList
              tracks={favorites}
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

export default FavoritesPage;
