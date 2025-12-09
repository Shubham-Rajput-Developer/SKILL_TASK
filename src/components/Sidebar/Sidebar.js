import React, { useState, useMemo } from 'react';
import { useAudio } from '../../hooks/useAudio';
import TrackList from './TrackList';
import SearchBar from './SearchBar';
import EmptyState from './EmptyState';
import './Sidebar.css';

const Sidebar = ({ onThemeToggle, theme }) => {
  const {
    currentTab,
    allTracks,
    favorites,
    recentlyPlayed,
    searchQuery,
    setSearchQuery,
    currentTrack,
    loadTrack,
    isFavorite,
    addFavorite,
  } = useAudio();

  // Filter tracks based on current tab
  const displayTracks = useMemo(() => {
    let tracks = [];

    if (currentTab === 'all') {
      tracks = allTracks;
    } else if (currentTab === 'favorites') {
      tracks = favorites;
    } else if (currentTab === 'recent') {
      tracks = recentlyPlayed;
    }

    // Apply search filter
    if (searchQuery.trim()) {
      tracks = tracks.filter((track) =>
        track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        track.artistName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return tracks;
  }, [currentTab, allTracks, favorites, recentlyPlayed, searchQuery]);

  const getTabTitle = () => {
    switch (currentTab) {
      case 'favorites':
        return 'Favorite Tracks';
      case 'recent':
        return 'Recently Played';
      default:
        return 'All Tracks';
    }
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">🎵 Music Library</h2>
      </div>

      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      <div className="sidebar-content">
        <div className="tracks-section">
          <h3 className="section-title">{getTabTitle()}</h3>

          {displayTracks.length === 0 ? (
            <EmptyState tab={currentTab} />
          ) : (
            <TrackList
              tracks={displayTracks}
              currentTrack={currentTrack}
              onSelectTrack={loadTrack}
              onToggleFavorite={addFavorite}
              isFavoriteFn={isFavorite}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
