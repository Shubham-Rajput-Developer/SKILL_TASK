import React from 'react';
import { useAudio } from '../hooks/useAudio';
import TrackInfo from '../components/Player/TrackInfo';
import Visualizer from '../components/Visualizer/Visualizer';
import PlayControls from '../components/Player/PlayControls';
import SeekBar from '../components/Player/SeekBar';
import VolumeControl from '../components/Player/VolumeControl';
import SearchBar from '../components/Sidebar/SearchBar';
import TrackList from '../components/Sidebar/TrackList';
import './HomePage.css';

const HomePage = () => {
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
    searchQuery,
    setSearchQuery,
    isFavorite,
    addFavorite,
    play,
  } = useAudio();

  const handleNext = () => {
    if (!currentTrack || !allTracks.length) return;
    const currentIndex = allTracks.findIndex((t) => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % allTracks.length;
    loadTrack(allTracks[nextIndex]);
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
    if (!currentTrack || !allTracks.length) return;
    const currentIndex = allTracks.findIndex((t) => t.id === currentTrack.id);
    const prevIndex = currentIndex === 0 ? allTracks.length - 1 : currentIndex - 1;
    loadTrack(allTracks[prevIndex]);
    if (isPlaying) {
      setTimeout(() => {
        const playPromise = play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(e => console.error('Play error:', e));
        }
      }, 100);
    }
  };

  const filteredTracks = allTracks.filter(
    (track) =>
      track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      track.artistName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="home-page">
      <div className="home-container">
        <div className="home-left">
          <div className="home-player">
            {currentTrack && (
              <>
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
                    currentTrackIndex={allTracks.findIndex((t) => t.id === currentTrack.id)}
                    totalTracks={allTracks.length}
                  />
                  <VolumeControl audioRef={audioRef} />
                </div>
              </>
            )}
          </div>
        </div>

        <div className="home-right">
          <div className="home-header">
            <h2>Now Playing Queue</h2>
          </div>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
          />
          <div className="home-tracks">
            <TrackList
              tracks={filteredTracks}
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

export default HomePage;
