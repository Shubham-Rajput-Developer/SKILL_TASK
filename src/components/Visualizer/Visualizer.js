import React, { useEffect, useRef } from 'react';
import './Visualizer.css';

const Visualizer = ({ isPlaying, audioRef, onCanvasReady }) => {
  const canvasRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);
  const animationIdRef = useRef(null);
  const contextRef = useRef(null);
  const audioContextRef = useRef(null);
  const sourceRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    contextRef.current = context;
    onCanvasReady(canvas);

    // Initialize Web Audio API only once
    if (!audioContextRef.current) {
      try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        audioContextRef.current = audioContext;

        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.85;
        analyserRef.current = analyser;
        dataArrayRef.current = new Uint8Array(analyser.frequencyBinCount);

        // Connect audio element to analyser only once
        if (audioRef && audioRef.current && !sourceRef.current) {
          try {
            if (typeof audioContext.createMediaElementAudioSource === 'function') {
              const source = audioContext.createMediaElementAudioSource(audioRef.current);
              sourceRef.current = source;
              source.connect(analyser);
              analyser.connect(audioContext.destination);
            } else {
              analyserRef.current = analyser;
            }
          } catch (error) {
            // Continue with analyser even if source connection fails
            analyserRef.current = analyser;
          }
        }
      } catch (error) {
        console.warn('Web Audio API error:', error.message);
      }
    }

    const draw = () => {
      animationIdRef.current = requestAnimationFrame(draw);

      const analyser = analyserRef.current;
      const dataArray = dataArrayRef.current;

      if (!analyser || !dataArray) return;

      try {
        analyser.getByteFrequencyData(dataArray);
      } catch (error) {
        return;
      }

      const width = canvas.width;
      const height = canvas.height;

      // Clear canvas with fade effect
      context.fillStyle = 'rgba(10, 10, 10, 0.2)';
      context.fillRect(0, 0, width, height);

      // Draw equalizer bars
      const barWidth = (width / dataArray.length) * 2.5;
      let x = 0;

      for (let i = 0; i < dataArray.length; i++) {
        const barHeight = (dataArray[i] / 255) * height * 0.8;

        // Create gradient for each bar
        const gradient = context.createLinearGradient(
          0,
          height - barHeight,
          0,
          height
        );
        gradient.addColorStop(0, '#1db954');
        gradient.addColorStop(0.5, '#1ed760');
        gradient.addColorStop(1, '#1db954');

        context.fillStyle = isPlaying
          ? gradient
          : 'rgba(29, 185, 84, 0.3)';
        context.fillRect(x, height - barHeight, barWidth - 2, barHeight);

        // Add reflection effect
        context.fillStyle = isPlaying
          ? 'rgba(29, 185, 84, 0.1)'
          : 'rgba(29, 185, 84, 0.05)';
        context.fillRect(
          x,
          height,
          barWidth - 2,
          Math.min(barHeight * 0.3, 20)
        );

        x += barWidth;
      }
    };

    draw();

    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, [isPlaying, audioRef, onCanvasReady]);

  return (
    <div className="visualizer-container">
      <canvas
        ref={canvasRef}
        width={280}
        height={120}
        className="visualizer-canvas"
      />
    </div>
  );
};

export default Visualizer;
