import { useState, useEffect, useRef, useCallback } from 'react';

const ANIMATION_DURATION_MS = 3000;

export function useAnimation() {
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const startProgressRef = useRef(0);

  const stop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    startTimeRef.current = null;
  }, []);

  const tick = useCallback((timestamp: number) => {
    if (startTimeRef.current === null) {
      startTimeRef.current = timestamp;
    }
    const elapsed = timestamp - startTimeRef.current;
    const remaining = 1.0 - startProgressRef.current;
    const duration = remaining * ANIMATION_DURATION_MS;
    const newProgress = Math.min(startProgressRef.current + elapsed / ANIMATION_DURATION_MS, 1.0);

    setProgress(newProgress);

    if (newProgress < 1.0 && elapsed < duration) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      setProgress(1.0);
      setIsPlaying(false);
      rafRef.current = null;
      startTimeRef.current = null;
    }
  }, []);

  const play = useCallback((currentProgress: number) => {
    stop();
    if (currentProgress >= 1.0) {
      startProgressRef.current = 0;
      setProgress(0);
    } else {
      startProgressRef.current = currentProgress;
    }
    setIsPlaying(true);
    rafRef.current = requestAnimationFrame(tick);
  }, [stop, tick]);

  const pause = useCallback(() => {
    stop();
    setIsPlaying(false);
  }, [stop]);

  const reset = useCallback(() => {
    stop();
    setProgress(0);
    setIsPlaying(false);
  }, [stop]);

  const seek = useCallback((value: number) => {
    const wasPlaying = isPlaying;
    stop();
    setIsPlaying(false);
    const clamped = Math.max(0, Math.min(1, value));
    setProgress(clamped);
    if (wasPlaying && clamped < 1.0) {
      startProgressRef.current = clamped;
      setIsPlaying(true);
      rafRef.current = requestAnimationFrame(tick);
    }
  }, [isPlaying, stop, tick]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play(progress);
    }
  }, [isPlaying, pause, play, progress]);

  // クリーンアップ
  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return { progress, isPlaying, setProgress: seek, togglePlay, reset, play };
}
