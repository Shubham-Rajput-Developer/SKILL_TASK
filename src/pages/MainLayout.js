import React, { useState, useEffect, useRef } from 'react';
import { useAudio } from '../hooks/useAudio';
import HomePage from './HomePage';
import FavoritesPage from './FavoritesPage';
import RecentPage from './RecentPage';
import ErrorBoundary from '../components/ErrorBoundary';
import './MainLayout.css';

const MainLayout = ({ theme, onThemeToggle }) => {
  const { currentTrack, currentTab, setCurrentTab, isPlaying, play } = useAudio();
  const [gradientBg, setGradientBg] = useState(
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  );
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef(null);

  useEffect(() => {
    if (currentTrack && isPlaying) {
      const playPromise = play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(e => console.error('Auto-play error:', e));
      }
    }
  }, [currentTrack, isPlaying, play]);

  // Handle click outside profile menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    if (showProfileMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showProfileMenu]);

  const renderPage = () => {
    switch (currentTab) {
      case 'favorites':
        return <FavoritesPage />;
      case 'recent':
        return <RecentPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <ErrorBoundary>
      <div
        className="main-layout"
        style={{
          background: gradientBg,
          transition: 'background 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        <div className="layout-container">
          {/* Project Header */}
          <div className="app-header">
            <div className="header-left">
              <div className="app-logo">🎵</div>
              <div className="app-title">
                <h1>SoundWave</h1>
                <p>Your Music, Your Way</p>
              </div>
            </div>
            <div className="header-right">
              <button
                className="theme-button"
                onClick={onThemeToggle}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>
              <div className="profile-section" ref={profileMenuRef}>
                <button
                  className="profile-button"
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  aria-label="Open profile menu"
                >
                  👤
                </button>
                {showProfileMenu && (
                  <div className="profile-menu">
                    <div className="profile-menu-header">
                      <span className="profile-name">User Profile</span>
                    </div>
                    <div className="profile-tabs">
                      <button
                        className={`profile-tab ${currentTab === 'home' ? 'active' : ''}`}
                        onClick={() => {
                          setCurrentTab('home');
                          setShowProfileMenu(false);
                        }}
                      >
                        🏠 Home
                      </button>
                      <button
                        className={`profile-tab ${currentTab === 'favorites' ? 'active' : ''}`}
                        onClick={() => {
                          setCurrentTab('favorites');
                          setShowProfileMenu(false);
                        }}
                      >
                        ❤️ Favorites
                      </button>
                      <button
                        className={`profile-tab ${currentTab === 'recent' ? 'active' : ''}`}
                        onClick={() => {
                          setCurrentTab('recent');
                          setShowProfileMenu(false);
                        }}
                      >
                        ⏱️ Recent
                      </button>
                    </div>
                    <div className="profile-menu-footer">
                      <button className="profile-option">⚙️ Settings</button>
                      <button className="profile-option">📊 Statistics</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="page-content">
            {renderPage()}
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
};

export default MainLayout;
