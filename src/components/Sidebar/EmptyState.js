import React from 'react';
import './EmptyState.css';

const EmptyState = ({ tab }) => {
  const getEmptyMessage = () => {
    switch (tab) {
      case 'favorites':
        return {
          icon: '❤️',
          title: 'No Favorites Yet',
          message: 'Start adding your favorite tracks to see them here!',
        };
      case 'recent':
        return {
          icon: '🕐',
          title: 'No Recently Played',
          message: 'Your recently played tracks will appear here.',
        };
      default:
        return {
          icon: '🎵',
          title: 'No Tracks Found',
          message: 'Try adjusting your search or filters.',
        };
    }
  };

  const { icon, title, message } = getEmptyMessage();

  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon}</div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-message">{message}</p>
    </div>
  );
};

export default EmptyState;
