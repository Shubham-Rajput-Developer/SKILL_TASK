import React, { createContext, useState, useCallback, useRef, useEffect } from 'react';

export const AudioContext = createContext();

export const AudioProvider = ({ children }) => {
  const audioRef = useRef(new Audio());
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [allTracks, setAllTracks] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [recentlyPlayed, setRecentlyPlayed] = useState([]);
  const [currentTab, setCurrentTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Initialize from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favoritesTracks');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }

    const savedRecent = sessionStorage.getItem('recentlyPlayedTracks');
    if (savedRecent) {
      setRecentlyPlayed(JSON.parse(savedRecent));
    }
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('favoritesTracks', JSON.stringify(favorites));
  }, [favorites]);

  // Save recently played to sessionStorage
  useEffect(() => {
    sessionStorage.setItem('recentlyPlayedTracks', JSON.stringify(recentlyPlayed));
  }, [recentlyPlayed]);

  // Setup audio element listeners
  useEffect(() => {
    const audio = audioRef.current;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration);
    const handleEnded = () => {
      setIsPlaying(false);
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, []);

  const loadTrack = useCallback((track) => {
    const audio = audioRef.current;
    audio.src = track.musicUrl;
    setCurrentTrack(track);
    setCurrentTime(0);

    // Add to recently played
    setRecentlyPlayed((prev) => {
      const filtered = prev.filter((t) => t.id !== track.id);
      return [track, ...filtered].slice(0, 10);
    });
  }, []);

  const play = useCallback(() => {
    const playPromise = audioRef.current.play();
    return playPromise || Promise.resolve();
  }, []);

  const pause = useCallback(() => {
    audioRef.current.pause();
  }, []);

  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  const seek = useCallback((time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  }, []);

  const setVolumeLevel = useCallback((vol) => {
    const clampedVol = Math.max(0, Math.min(1, vol));
    audioRef.current.volume = clampedVol;
    setVolume(clampedVol);
  }, []);

  const addFavorite = useCallback((track) => {
    setFavorites((prev) => {
      const exists = prev.some((t) => t.id === track.id);
      if (exists) {
        return prev.filter((t) => t.id !== track.id);
      } else {
        return [...prev, track];
      }
    });
  }, []);

  const isFavorite = useCallback((trackId) => {
    return favorites.some((t) => t.id === trackId);
  }, [favorites]);

  const value = {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    allTracks,
    setAllTracks,
    favorites,
    setFavorites,
    recentlyPlayed,
    setRecentlyPlayed,
    currentTab,
    setCurrentTab,
    searchQuery,
    setSearchQuery,
    loadTrack,
    play,
    pause,
    togglePlayPause,
    seek,
    setVolumeLevel,
    addFavorite,
    isFavorite,
    audioRef
  };

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
};

export default AudioProvider;
